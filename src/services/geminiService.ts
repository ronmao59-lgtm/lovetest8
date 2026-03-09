import { GoogleGenAI, Type } from "@google/genai";
import { Dimension } from "../constants";

export interface DetailedReport {
  coreTraits: string;
  prosAndCons: string;
  relationshipImpact: string;
  advice: string;
  selfAdjustment: string;
  dimensionAnalysis: Record<Dimension, string>;
}

export async function generateDetailedReport(
  totalScore: number,
  level: string,
  dimensionScores: Record<Dimension, number>
): Promise<DetailedReport> {
  // Initialize inside the function to ensure fresh API key usage
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  const prompt = `
    你是一位资深的心理咨询师。请根据以下测评结果，为用户生成一份深度、温和、专业的亲密关系占有欲测评报告。
    
    测评结果：
    - 总分：${totalScore}（总分范围30-150）
    - 等级：${level}
    - 维度得分（每个维度满分30分）：
      ${Object.entries(dimensionScores).map(([d, s]) => `- ${d}: ${s}分`).join('\n')}
    
    请严格按照以下JSON格式返回报告内容，不要包含任何Markdown格式的包裹：
    {
      "coreTraits": "核心特质分析（100字左右）",
      "prosAndCons": "在亲密关系中的优势与潜在风险（100字左右）",
      "relationshipImpact": "对亲密关系的具体影响说明（100字左右）",
      "advice": "针对性的相处建议（3-4条）",
      "selfAdjustment": "自我调整指南（3-4条）",
      "dimensionAnalysis": {
        "情感依赖度": "针对该维度的具体分析（80字左右）",
        "社交控制欲": "针对该维度的具体分析（80字左右）",
        "空间占有欲": "针对该维度的具体分析（80字左右）",
        "信任安全感": "针对该维度的具体分析（80字左右）",
        "表达方式": "针对该维度的具体分析（80字左右）"
      }
    }
    
    语气要求：温和、专业、不带评判性、富有同理心。
  `;

  try {
    // Add a timeout to the AI call
    const timeoutPromise = new Promise((_, reject) => 
      setTimeout(() => reject(new Error("AI generation timed out")), 15000)
    );

    const aiCallPromise = ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });

    const response = await Promise.race([aiCallPromise, timeoutPromise]) as any;

    const text = response.text;
    if (!text) throw new Error("Empty response from AI");
    
    // Clean potential markdown if AI ignores instructions
    const jsonStr = text.replace(/```json\n?|```/g, '').trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI Report Generation Error:", error);
    // Fallback report logic if AI fails
    return {
      coreTraits: `根据你的得分 ${totalScore}，你处于${level}状态。你在${Object.entries(dimensionScores).sort((a,b) => (b[1] as number)-(a[1] as number))[0][0]}方面表现最为突出。`,
      prosAndCons: "优势在于你非常重视这段关系，愿意投入大量情感；风险在于过度的关注可能演变为控制，让对方感到窒息。",
      relationshipImpact: "这种占有欲可能会让关系初期充满激情，但长期来看，如果缺乏信任，会导致双方疲惫不堪。",
      advice: "尝试建立更多的自我空间；学会表达脆弱而非愤怒；定期进行深度沟通。",
      selfAdjustment: "练习正念冥想；培养独立兴趣爱好；反思安全感的来源。",
      dimensionAnalysis: {
        [Dimension.EmotionalDependency]: "您在情感上对伴侣有较高的依赖，渴望时刻获得关注。",
        [Dimension.SocialControl]: "您倾向于关注伴侣的社交动态，希望能掌控其社交范围。",
        [Dimension.SpatialPossessiveness]: "您对伴侣的个人空间有较强的占有欲，希望参与其所有活动。",
        [Dimension.TrustSecurity]: "您的安全感可能略显不足，容易产生怀疑或焦虑情绪。",
        [Dimension.ExpressionStyle]: "您的表达方式可能比较直接或带有情绪，需要学习更温和的沟通。"
      }
    };
  }
}
