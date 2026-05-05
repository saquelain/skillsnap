interface ResourcePageContentProps {
  content: string;
}

export default function ResourcePageContent({ content }: ResourcePageContentProps) {
  return (
    <div
      className="max-w-none text-slate-800
        [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:text-[#042F87] [&_h1]:mt-8 [&_h1]:mb-4
        [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-[#042F87] [&_h2]:mt-6 [&_h2]:mb-3
        [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#262626] [&_h3]:mt-5 [&_h3]:mb-2
        [&_h4]:text-lg [&_h4]:font-semibold [&_h4]:text-[#262626] [&_h4]:mt-4 [&_h4]:mb-2
        [&_p]:leading-7 [&_p]:text-[#262626] [&_p]:mb-4
        [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4
        [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-4
        [&_li]:text-[#262626] [&_li]:leading-7 [&_li]:mb-1
        [&_blockquote]:border-l-4 [&_blockquote]:border-[#042F87] [&_blockquote]:pl-4
        [&_blockquote]:italic [&_blockquote]:text-[#474967] [&_blockquote]:my-4
        [&_a]:text-[#042F87] [&_a]:underline [&_a]:underline-offset-2
        [&_strong_a]:text-[#042F87]
        [&_a_strong]:text-[#042F87]
        [&_strong]:font-semibold [&_strong]:text-[#262626]
        [&_code]:bg-slate-100 [&_code]:rounded [&_code]:px-1 [&_code]:text-sm
        [&_code]:font-mono [&_code]:text-rose-600
        [&_pre]:bg-slate-900 [&_pre]:rounded-lg [&_pre]:p-4 [&_pre]:my-4
        [&_pre_code]:text-slate-100 [&_pre_code]:text-sm [&_pre_code]:bg-transparent
        [&_img]:rounded-lg [&_img]:max-w-full [&_img]:my-4
        [&_table]:w-full [&_table]:border-collapse [&_table]:my-4
        [&_th]:border [&_th]:border-slate-300 [&_th]:bg-[#AEE3F0]
        [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold
        [&_td]:border [&_td]:border-slate-300 [&_td]:px-3 [&_td]:py-2
        [&_mark]:bg-yellow-200 [&_mark]:rounded [&_mark]:px-0.5
        [&_hr]:border-[#E2E0E5] [&_hr]:my-6
      "
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}