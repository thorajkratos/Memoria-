const About = () => {
  return (
    <div className="flex justify-center px-4 sm:px-6 lg:px-10 my-10">
      <div className="w-full max-w-3xl bg-base-200 shadow-xl hover:shadow-2xl rounded-3xl p-6 md:p-8">
        <h1 className="text-3xl font-bold text-center mb-7">About DayBook</h1>
        <p className="text-lg text-center mb-4">
          Memoria is a secure and trusted digital journal designed to protect
          your most personal thoughts and memories. Built with a focus on
          simplicity and reliability, our application allows you to document
          your life's experiences with effortless ease. At the heart of Memoria
          is our unwavering commitment to your privacy. We've implemented robust
          security measures to ensure your entries remain confidential and
          protected from unauthorized access. Your personal reflections deserve
          a safe space, and we've built Memoria to provide exactly that.
          Experience a distraction-free journaling environment that helps you
          focus on what truly matters - capturing your thoughts, emotions, and
          memories without interruptions. Whether you're recording daily
          experiences, working through challenges, or preserving precious
          moments, Memoria provides the perfect digital sanctuary for your
          personal journey. With an intuitive interface and seamless
          functionality across all your devices, Memoria makes journaling an
          enjoyable daily habit rather than a chore. Your peace of mind is our
          priority, and we've designed every aspect of Memoria to ensure your
          journaling remains personal, secure, and meaningful.
        </p>

        <div className="divider"></div>

        <h2 className="text-2xl font-bold text-center mb-4">What You Can Do</h2>
        <ul className="space-y-3 text-lg px-4 sm:px-6">
          <li className="flex items-start gap-2">
            <span>✅</span>
            <span>
              <strong>Write & Manage Entries:</strong> Effortlessly create,
              edit, and delete daybook entries while keeping them safe.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span>📅</span>
            <span>
              <strong>Track Your Memories:</strong> Capture experiences from any
              date, ensuring your journey is well-documented.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span>🎨</span>
            <span>
              <strong>Personalize Your Profile:</strong> Customize your identity
              while maintaining account security.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span>🔒</span>
            <span>
              <strong>Advanced Security Features:</strong> Protect your daybook
              entries with encrypted authentication, strong passwords, and
              secure cookies.
            </span>
          </li>
        </ul>

        <div className="divider"></div>

        <h2 className="text-2xl font-bold text-center mb-4">Tech Stack</h2>
        <p className="text-lg text-center mb-4">
          Built with modern technologies to ensure a <strong>secure</strong> and
          <strong> efficient</strong> journaling experience:
        </p>
        <ul className="space-y-3 text-lg px-4 sm:px-6">
          <li className="flex items-start gap-2">
            <span>⚛️</span>
            <span>
              <strong>Frontend:</strong> React.js with DaisyUI & TailwindCSS
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span>🖥️</span>
            <span>
              <strong>Backend:</strong> Node.js & Express.js
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span>🔑</span>
            <span>
              <strong>Auth:</strong> JWT with secure HTTP cookies
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span>📡</span>
            <span>
              <strong>State:</strong> Redux Toolkit (RTK) & RTK Query
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span>🗄️</span>
            <span>
              <strong>Database:</strong> MongoDB with server-side validation
            </span>
          </li>
        </ul>

        <div className="divider"></div>

        <p className="text-lg text-center">
          Start your journaling journey with <strong>DayBook</strong> - where
          your memories are <strong>secure</strong>, <strong>personal</strong>,
          and always accessible.
        </p>

        {/* <div className="text-center mt-5">
          <a href="  " target="_blank">
            <button className="btn btn-primary">
              Explore the Code on GitHub
            </button>
          </a>
        </div> */}


      </div>
    </div>
  );
};

export default About;
