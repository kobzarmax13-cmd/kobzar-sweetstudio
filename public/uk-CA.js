const cakes=['Перлинна річниця','Сині перегони','Чаювання','Кавуновий настрій']
const labels={copy:"Скопіювати текст",manual:"Скопіюйте виділений текст",done:"Скопійовано ✓"}
const orderText=({date,people,design,notes})=>['Вітаю! Хочу замовити торт на '+new Intl.DateTimeFormat('uk-UA',{dateStyle:'long',timeZone:'UTC'}).format(new Date(date)).replace(/\.$/,'')+'.','Кількість гостей — '+people+'.','Оформлення — '+design+'.',notes,'Чи вільна ця дата і яка орієнтовна вартість?'].filter(Boolean).join('\n')
