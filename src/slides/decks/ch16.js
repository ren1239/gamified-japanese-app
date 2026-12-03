// Slide extras for Ch.16 — format in decks/ch15.js. Markup: [grammar] = vermilion, {noun} = indigo.
export default {
  'ch16-teageru': {
    rows: [
      ['てあげる', 'I / anyone do it for others', ['私は妹に漫画を貸し[てあげました]']],
      ['てくれる', 'someone does it for me or my side', ['友達が京都を案内し[てくれました]']],
      ['てもらう', 'I get someone (に) to do it for me', ['私は母に起こし[てもらいました]']],
    ],
    uses: [
      ['母を手伝っ[てあげました]', 'the verb keeps its own particles (手伝う takes を)'],
      ['母に起こし[てもらいました]', 'てもらう: the person who does it takes に'],
    ],
    examples: [
      ['妹に漫画を貸し[てあげました]。', 'I lent my little sister a comic book.'],
      ['友達が京都を案内し[てくれました]。', 'A friend showed me around Kyoto.'],
      ['ルームメイトに作文を直し[てもらいました]。', 'I had my roommate correct my essay.'],
      ['弟を公園に連れていっ[てあげました]。', 'I took my little brother to the park.'],
      ['たけしさんが昼ご飯をおごっ[てくれました]。', 'Takeshi treated me to lunch.'],
    ],
  },
  'ch16-request': {
    rows: [
      ['Casual', 'friends, family', ['貸し[てくれない]？', '貸し[てもらえない]？']],
      ['Polite', 'classmates, coworkers', ['貸し[てくれませんか]', '貸し[てもらえませんか]']],
      ['Most polite', 'teachers, bosses, strangers', ['貸し[ていただけませんか]']],
    ],
    uses: [
      ['もら[える]・いただ[ける]', 'potential forms: "could I receive…?"'],
      ['〜ので、〜[ていただけませんか]', 'a reason first makes it softer'],
    ],
    examples: [
      ['先生、推薦状を書い[ていただけませんか]。', 'Professor, could you please write me a letter of recommendation?'],
      ['このファイルを英語に訳し[ていただけませんか]。', 'Could you translate this file into English?'],
      ['ノート、貸し[てくれない]？', 'Can you lend me your notes?'],
      ['すみません、駅までの道を教え[てもらえませんか]。', 'Excuse me, could you tell me the way to the station?'],
      ['よくわからないので、もう一度説明し[ていただけませんか]。', 'I don\'t quite understand, so could you explain once more?'],
    ],
  },
  'ch16-toii': {
    equation: {
      parts: [{ cap: 'present short form', jp: '奨学金がもらえる' }, { cap: 'I hope', jp: 'といいですね', kind: 'hl' }],
      en: 'I hope you get the scholarship.',
    },
    uses: [
      ['[といいですね]', 'hoping for the listener (casual: といいね)'],
      ['[といいんですが]', 'hoping for yourself (casual: といいんだけど)'],
      ['雨が降らない[といいですね]', 'negative: I hope it doesn\'t rain'],
      ['大学院に行ける[といいんですが]', 'potential verbs are common here'],
    ],
    examples: [
      ['奨学金がもらえる[といいですね]。', 'I hope you get the scholarship.'],
      ['期末試験がやさしい[といいんですが]。', 'I hope the final exam is easy.'],
      ['あしたは台風が来ない[といいですね]。', 'Let\'s hope the typhoon doesn\'t come tomorrow.'],
      ['財布が見つかる[といいですね]。', 'I hope your wallet turns up.'],
      ['大学院に行ける[といいんだけど]。', 'I hope I can go to grad school.'],
    ],
  },
  'ch16-toki': {
    rows: [
      ['Verb', 'short form + 時', ['日本に行く[時]', '日本に行った[時]']],
      ['Adjective', 'い + 時 · な + な時', ['寂しい[時]', '暇[な時]']],
      ['Noun', '+ の + 時', ['子供[の時]']],
    ],
    uses: [
      ['京都に[行く時]、買いました', 'bought it before the trip'],
      ['京都に[行った時]、買いました', 'bought it in Kyoto'],
    ],
    examples: [
      ['[寂しい時]、親に電話します。', 'When I\'m lonely, I call my parents.'],
      ['うちを[出る時]、「いってきます」と言います。', 'When I leave home, I say "itte kimasu".'],
      ['道に[迷った時]、駅員さんに聞きました。', 'When I got lost, I asked a station attendant.'],
      ['[子供の時]、大阪に住んでいました。', 'When I was a child, I lived in Osaka.'],
      ['[落ち込んだ時]、友達が話を聞いてくれました。', 'When I was feeling down, a friend listened to me.'],
    ],
  },
  'ch16-tesumimasen': {
    rows: [
      ['I did it', 'て-form + すみませんでした', [['遅くなる', '遅くなって'], ['笑う', '笑って']]],
      ['I didn\'t do it', 'short negative → 〜なくて', [['出さない', '出さなくて'], ['来ない', '来なくて']]],
    ],
    uses: [
      ['遅くなっ[てすみませんでした]', 'I\'m sorry I\'m late'],
      ['返事をし[なくてすみませんでした]', 'I\'m sorry I didn\'t reply'],
      ['起こし[てごめん]', 'casual: sorry I woke you up'],
    ],
    examples: [
      ['遅くなっ[てすみませんでした]。', 'I\'m sorry I\'m late.'],
      ['授業中に笑っ[てすみませんでした]。', 'I\'m sorry I laughed during class.'],
      ['宿題を出さ[なくてすみませんでした]。', 'I\'m sorry I didn\'t hand in my homework.'],
      ['電車に乗り遅れ[てすみませんでした]。', 'I\'m sorry I missed the train.'],
      ['起こし[てごめん]。', 'Sorry I woke you up.'],
    ],
  },
}
