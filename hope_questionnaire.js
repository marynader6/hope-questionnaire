const questions = [
    'حاسس إني بعمل كويس في حياتي.',
    'بقدر أفكر في طرق كتير أحقق بيها الحاجات اللي بتهمني في حياتي.',
    'حاسس إني بعمل كويس زي غيري من الناس اللي في نفس سني.',
    'لما بواجه مشكلة، بقدر أفكر في طرق كتير ومختلفة عشان أحلها.',
    'شايف إن الحاجات اللي عملتها وحققتها في الماضي هتساعدني في المستقبل.',
    'حتى لما غيري بيفكروا يستسلموا، بكون عارف إني أقدر ألاقي طرق أحل بيها المشكلة.'
];
const opts = ['ولا مرة', 'نادرًا', 'أحيانًا', 'غالبًا', 'معظم الوقت', 'طول الوقت'];

document.getElementById('questions').innerHTML = questions
    .map((question, i) => `<fieldset><legend>${i + 1}. ${question}</legend>${opts
        .map((option, j) => `<label><input type="radio" name="q${i}" value="${j + 1}"> ${option}</label>`)
        .join('')}</fieldset>`)
    .join('');

document.getElementById('form').addEventListener('submit', event => {
    event.preventDefault();
    let score = 0;

    for (let i = 0; i < questions.length; i++) {
        const answer = document.querySelector(`input[name="q${i}"]:checked`);
        if (!answer) {
            document.getElementById('error').textContent = 'من فضلك جاوبي على كل الأسئلة أولًا.';
            document.querySelectorAll('fieldset')[i].scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }
        score += Number(answer.value);
    }

    document.getElementById('error').textContent = '';
    let level;
    let message;
    if (score <= 8) {
        level = 'أحتاج أن أكتشف الرجاء (رجاء منخفض جدًا)';
        message = 'ممكن تكون بتمر بفترة مش شايف فيها طريق واضح لقدام، أو مش قادر تتخيل إن الأمور ممكن تتغير للأحسن. لكن افتكر إن فقدانك للإحساس بالرجاء دلوقتي مش معناه إن مفيش أمل. لسه فيه بدايات جديدة وفرص تستحق تديها فرصة.';
    } else if (score <= 12) {
        level = 'أبحث عن الرجاء (رجاء منخفض نسبيًا)';
        message = 'يمكن أوقات بتلاقي صعوبة إنك تشوف حلول للمشاكل أو تتوقع إن بكرة يكون أحسن. حاول تفتكر المواقف اللي قدرت تتخطاها قبل كده، وافتكر إنك مش مضطر تواجه كل حاجة لوحدك.';
    } else if (score <= 16) {
        level = 'الرجاء ينمو بداخلي (رجاء متوسط)';
        message = 'عندك بالفعل بذور رجاء، حتى لو مش بتحس بيها طول الوقت. ممكن تحتاج تدي لنفسك فرصة تشوف إمكانياتك بشكل أوضح، وتفتكر إن كل خطوة صغيرة بتاخدها لقدام ممكن تفتحلك طريق جديد.';
    } else if (score <= 24) {
        level = 'أعيش بالرجاء (رجاء مرتفع)';
        message = 'عندك قدرة كويسة إنك تشوف فرص وحلول حتى وسط الصعوبات. بتعرف إن المشاكل مش نهاية الطريق، وإن دايمًا فيه طرق تانية ممكن تجربها. حافظ على الرجاء ده، وافتكر إنه محتاج يتغذى باستمرار.';
    } else {
        level = 'الرجاء يملأ حياتي (رجاء مرتفع جدًا)';
        message = 'عندك نظرة مليانة رجاء، وبتقدر تشوف الفرص حتى وسط التحديات. عندك ثقة في قدرتك على تخطي الصعوبات وإيجاد طرق جديدة للوصول لأهدافك. خلي الرجاء اللي جواك مصدر قوة ليك، وكمان نور تشاركه مع اللي حواليك.';
    }
    const result = document.getElementById('result');
    result.hidden = false;
    result.innerHTML = `<h2>نتيجتك: ${score} من 36</h2>
                        <h3>${level}</h3>
                        <p>${message}</p>
                        <p><button type="button" id="again">إعادة الاختبار</button></p>`;
    document.getElementById('again').addEventListener('click', () => {
        document.getElementById('form').reset();
        result.hidden = true;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    result.scrollIntoView({ behavior: 'smooth' });
});
