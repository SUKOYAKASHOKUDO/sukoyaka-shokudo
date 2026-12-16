export type NewsPost = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  publishedAt: string;
  pinned?: boolean;
  author?: string;
  coverImage?: string;
  coverImageAlt?: string;
  body: string;
  additionalImages: { src: string; alt: string; afterParagraph: number; width?: number; height?: number }[];
  status: "draft" | "published";
};

export const newsPosts: NewsPost[] = [
  {
    slug: "christmas-cards-olive-saplings-2026",
    title: "クリスマスカードを子どもたちへ。オリーブの苗木の希望者も募集しています",
    category: "ご寄付・ご支援",
    summary: "NGOシェイクハンド様から、クリスマスカードとオリーブの苗木のプレゼントについて、温かいお申し出をいただきました。すこやか食堂に来るお子さんへカードをプレゼントし、苗木を育ててみたいお子さんも募集しています。",
    publishedAt: "2026-12-16",
    coverImage: "/images/news/christmas-card-olive-front-20261216.jpg",
    coverImageAlt: "NGOシェイクハンド様からご案内いただいた、緑の背景に赤いリボンとオリーブを描いたクリスマスカードの表面",
    body: "このたび、特定非営利活動法人NGOシェイクハンドの代表理事・山下泰弘様から、すこやか食堂に集まる子どもたちへ、クリスマスカードを届けたいとの温かいお申し出をいただきました。\n\nオリーブの葉と実が描かれた、緑のクリスマスカードです。すこやか食堂に来るお子さんたちへ、クリスマスの小さな贈り物としてプレゼントする予定です。\n\n**オリーブの苗木を育ててみたいお子さんを募集しています**\n\nクリスマスカードに加えて、オリーブを育ててみたいお子さんには、苗木を一人に一鉢ずつお届けする予定とのご案内もいただいています。\n\n苗木のお届けは、クリスマス当日ではなく、植え付けに適した時期の予定です。葉が増えたり、少しずつ大きくなったりする様子を、ご家族で楽しむきっかけになればうれしいです。\n\n**ご希望の方は、すこやか食堂へお知らせください**\n\nオリーブの苗木をご希望の保護者の方は、食堂のスタッフ、公式InstagramのDM、またはメールで、苗木を希望するお子さんの人数をお知らせください。お子さんだけでのお申し込みはせず、保護者の方からご相談をお願いいたします。\n\nクリスマスカードだけのご希望も歓迎です。カードのお渡し方法や苗木の詳しいお届け時期については、ご相談の際に確認させていただきます。\n\n公式Instagram：@mi_repollito\n\nhttps://www.instagram.com/mi_repollito/\n\nメール：sukoyakashokudo@gmail.com\n\n子どもたちのクリスマスを思い、植物を育てる楽しさまで届けようとしてくださるお気持ちに、心より感謝申し上げます。\n\nNGOシェイクハンドの皆さま、山下様、温かいお申し出をありがとうございます。\n\n**すこやか食堂 スタッフ一同**",
    additionalImages: [
      {
        src: "/images/news/christmas-card-olive-front-20261216.jpg",
        alt: "クリスマスカードの表面。「きみへおくる 小さなオリーブ」と描かれた、赤いリボンのカード",
        afterParagraph: 1,
        width: 1240,
        height: 1748,
      },
      {
        src: "/images/news/christmas-card-olive-back-20261216.jpg",
        alt: "クリスマスカードの裏面。希望するお子さんへのオリーブの苗木のプレゼントと、育てる楽しさを伝えるご案内",
        afterParagraph: 4,
        width: 1748,
        height: 1240,
      },
    ],
    status: "published",
  },
  {
    "slug": "christmas-party-2026",
    "title": "🎄 すこやか食堂 クリスマスパーティー開催のお知らせ ～ご支援のお願い～",
    "category": "お知らせ",
    "summary": "すこやか食堂では、12月19日（土）に子どもたちのクリスマスパーティーを開催いたします！\nこのたび、ある法人様からの温かいご寄付により、子どもたちのためのクリスマスパーティーを開催できることとなりました。",
    "publishedAt": "2026-12-12",
    "coverImage": "/images/news/christmas-party-20261219.webp",
    "coverImageAlt": "12月19日開催のクリスマスパーティーとご支援募集のご案内",
    "body": "すこやか食堂では、12月19日（土）に子どもたちのクリスマスパーティーを開催いたします！\n\nこのたび、ある法人様からの温かいご寄付により、子どもたちのためのクリスマスパーティーを開催できることとなりました。\n子どもたちの笑顔のためにお力添えいただきましたこと、心より感謝申し上げます。\n\n**【開催概要】**\n\n・開催日：2026年12月19日（土）\n・開催時間：14時～16時\n・会場：すこやか食堂\n・参加予定：子どもたち約30名（小さなお子さんから小学生くらいまで）\n\n**【クリスマスパーティーへのご支援を募集しています】**\n\n子どもたちに、より楽しく、心に残るクリスマスを過ごしてもらえるよう、個人・企業・団体の皆さまからのご支援を募集しております。\n\n・お料理に使用する食材\n・お菓子や飲み物\n・子どもたちへのクリスマスプレゼント\n・ご家庭で使わなくなったおもちゃや絵本\n\n少量からでも大歓迎です。ご家庭で大切にされてきたおもちゃや絵本も、子どもたちの新たな笑顔につながります。\n\nご寄付をご検討いただける方は、公式InstagramのDMまたはメールにて、事前にお気軽にご連絡ください。\n\n公式Instagram：@mi_repollito\n\nhttps://www.instagram.com/mi_repollito/\n\nメール：sukoyakashokudo@gmail.com\n\n**地域の皆さまの温かいお気持ちを、子どもたちの笑顔へ。**\n\n皆さまと一緒に、子どもたちの心に残る、温かなクリスマスをつくっていければと思っております。\n\n温かいご支援、ご協力をどうぞよろしくお願いいたします。\n\n**すこやか食堂 スタッフ一同**",
    "additionalImages": [
      {
        "src": "/images/news/christmas-party-20261219.webp",
        "alt": "12月19日開催のクリスマスパーティーとご支援募集のご案内",
        "afterParagraph": 1
      }
    ],
    "status": "published"
  },
  {
    "slug": "emilio-donation",
    "title": "エミリオさんから、たくさんの絵本とおもちゃをご寄付いただきました。",
    "category": "ご寄付・ご支援",
    "summary": "エミリオさんがすこやか食堂にお越しくださり、たくさんの絵本やおもちゃをご寄付くださいました。子どもたちへの温かいご支援に、心より感謝申し上げます。",
    "publishedAt": "2026-12-12",
    "coverImage": "/images/news/emilio-donation-20261212.jpg",
    "coverImageAlt": "エミリオさんからご寄付いただいた絵本とおもちゃ",
    "body": "12月12日、エミリオさんがすこやか食堂にお越しくださり、たくさんの絵本やおもちゃをご寄付くださいました。\n\n大切にされてきた絵本やおもちゃが、今度はすこやか食堂に集う子どもたちのもとで、新たな思い出を紡いでいきます。\n\n子どもたちが絵本を通じて新しい世界に出会い、おもちゃを通じて楽しい時間を過ごせるよう、大切に活用させていただきます。\n\nエミリオさん、このたびは心温まるご寄付を本当にありがとうございました。\n\nまたお時間のあるときには、ぜひすこやか食堂へ遊びにいらしてください。\n\nこれからも、地域の皆さまとのつながりを大切にしながら、子どもたちが笑顔で過ごせる居場所づくりに取り組んでまいります。\n\n**すこやか食堂 スタッフ一同**",
    "additionalImages": [
      {
        "src": "/images/news/emilio-donation-20261212.jpg",
        "alt": "エミリオさんからご寄付いただいた絵本とおもちゃ",
        "afterParagraph": 0
      }
    ],
    "status": "published"
  },
  {
    "slug": "shirushi-ohagi-activity",
    "title": "しるし株式会社様が「おはぎ作り」の活動を紹介してくださいました",
    "category": "活動報告",
    "summary": "毎月第2土曜日のすこやか食堂の開催をご支援くださっている、しるし株式会社様が、10月10日に行われた「おはぎ作り」の様子をnoteで紹介してくださいました。",
    "publishedAt": "2026-10-18",
    "coverImage": "/images/news/shirushi-ohagi-note.jpg",
    "coverImageAlt": "しるし株式会社の子ども食堂10月レポート「おはぎ編」",
    "body": "しるし株式会社様には、毎月第2土曜日に行われるすこやか食堂の開催をご支援いただいています。\n\nこのたび、しるし株式会社様が、10月10日に行われた「おはぎ作り」の様子をnoteの記事で紹介してくださいました。\n\n当日は、子どもたちのリクエストにより、みんなでおはぎ作りに挑戦しました。ご飯を丸めたり、好きな味を選んだりしながら、楽しく活動する様子が紹介されています。\n\n日頃からの温かいご支援と、今回の活動のご紹介に心より感謝申し上げます。\n\n詳しい活動の様子は、以下の記事からご覧いただけます。\n\nhttps://note.com/shirushi_web3/n/n584a8e1d890b",
    "additionalImages": [],
    "status": "published"
  },
  {
    "slug": "website-renewal",
    "title": "すこやか食堂のホームページを新しく公開しました。",
    "category": "お知らせ",
    "summary": "すこやか食堂のホームページを新しく公開しました。日々の活動や温かいご支援をお伝えしていきます。",
    "publishedAt": "2026-10-15",
    "author": "林 祐樹",
    "body": "最近、すこやか食堂のホームページを新しく公開しました。\n\nこんにちは。すこやか食堂の活動を、裏方からお手伝いしている林 祐樹です。\n\n普段は主にホームページの制作などを担当しており、表に出ることはほぼありません。\n\n私自身に子どもはいませんが、子どもたちが安心して過ごし、地域の人々と自然につながれる居場所をつくりたいという代表の思いに共感し、私も微力ながら活動に携わっています。\n\nこのホームページを通じて、食堂の日々の様子や、地域の皆さまからいただいた温かいご支援、ちょっとした出来事などもお伝えしていければと思っています。\n\nこれからも、表には見えないところから、すこやか食堂を支えていければと思っています。\n\nどうぞよろしくお願いいたします。\n\n**すこやか食堂 ボランティア**  \n**林 祐樹**",
    "additionalImages": [],
    "status": "published"
  },
  {
    "slug": "sapporo-kaisei-interview",
    "title": "市立札幌開成中等教育学校の皆さんが取材に来てくださいました。",
    "category": "活動報告",
    "summary": "市立札幌開成中等教育学校の生徒の皆さんが、探究学習の一環としてインタビューにお越しくださいました。",
    "publishedAt": "2026-10-15",
    "coverImage": "/images/news/sapporo-kaisei-interview.jpg",
    "coverImageAlt": "市立札幌開成中等教育学校の皆さんとのインタビュー時の集合写真",
    "body": "10月15日、市立札幌開成中等教育学校の生徒の皆さんが、探究学習の一環として、すこやか食堂へインタビューにお越しくださいました。\n\n今回の訪問は、子ども食堂が抱える課題や地域社会での役割について調査・研究する活動の一環として行われたものです。\n\n当日は、実際にすこやか食堂を開催している時間帯にお越しいただき、食堂の活動内容や運営の仕組み、子ども食堂の役割などについてお話しする機会となりました。\n\n地域の子ども食堂に関心を持ち、自ら調べ、学ぼうとする皆さんの姿勢は、私たちにとっても大変うれしいものでした。\n\n今回のインタビューが、皆さんの学びや今後の研究活動に少しでもお役に立てれば幸いです。\n\n市立札幌開成中等教育学校の皆さん、このたびはすこやか食堂へお越しいただき、誠にありがとうございました。\n\nすこやか食堂は、これからも地域の皆さんとの交流やつながりを大切にしながら、活動を続けてまいります。",
    "additionalImages": [
      {
        "src": "/images/news/sapporo-kaisei-interview.jpg",
        "alt": "市立札幌開成中等教育学校の皆さんとのインタビュー時の集合写真",
        "afterParagraph": 2
      }
    ],
    "status": "published"
  },
  {
    "slug": "aka-to-ao",
    "title": "📚 絵本『アカとアオ』をいただきました",
    "category": "ご寄付・ご支援",
    "summary": "絵本『アカとアオ』をお送りいただきました。本棚での展示と、一緒に絵本を読んだ様子をご紹介します。",
    "publishedAt": "2026-10-15",
    "coverImage": "/images/news/aka-to-ao-book.jpg",
    "coverImageAlt": "絵本『アカとアオ』の表紙",
    "body": "# 📚 絵本『アカとアオ』をいただきました\n\nこのたび、Webコンサルタントの山和さん（Xhttps://x.com/yama7713）からのご紹介で、\n絵本『アカとアオ』の著者、出石 卓（いずし たく）さんから絵本をお送りいただきました。\n\n先日、すこやか食堂の本棚に飾らせていただきました。\n\n『アカとアオ』は、人間と友達になりたいサルの兄弟を描いた物語です。\n\n物をあげるだけでなく、相手の気持ちを考えて行動することの大切さや、本当の友情とは何かを考えさせてくれる絵本です。\n\nまた、同じくボランティア活動をしている飯田さんの娘さんと、一緒に絵本を読ませていただきました。\n\nご紹介くださった山和さん、絵本をお送りくださった出石さん、ありがとうございました。\n\nすこやか食堂にお越しの際は、ぜひ手に取って読んでみてください。\n\n📖 絵本『アカとアオ』のWebサイト\n\n公式サイトでは、物語を読んだり聴いたりできるほか、登場人物との会話や英語学習なども楽しめます。\n\nhttps://storybloom-talkgrow.lovable.app/",
    "additionalImages": [
      {
        "src": "/images/news/aka-to-ao-bookshelf.jpg",
        "alt": "棚に飾られた絵本『アカとアオ』とドライフラワー",
        "afterParagraph": 1
      },
      {
        "src": "/images/news/aka-to-ao-book.jpg",
        "alt": "絵本『アカとアオ』の表紙",
        "afterParagraph": 1
      },
      {
        "src": "/images/news/aka-to-ao-reading.jpg",
        "alt": "テーブルで絵本を開いて読み聞かせをしている様子",
        "afterParagraph": 4
      }
    ],
    "status": "published"
  }
];

export function getPublishedNewsPosts(posts: readonly NewsPost[] = newsPosts): NewsPost[] {
  return posts.filter((post) => post.status === "published")
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned))
      || b.publishedAt.localeCompare(a.publishedAt));
}
