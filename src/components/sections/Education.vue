<template>

<section class="education" id="education">

    <div class="section-title">

        <span>Education</span>

        <h2>Academic Journey</h2>

        <p>
            A journey of continuous learning, from elementary school to
            completing a bachelor's degree ahead of schedule while pursuing
            another undergraduate degree in Information Systems.
        </p>

    </div>

    <div class="education-wrapper">

        <div class="timeline">

            <!-- UNIVERSITY -->

            <div class="university-row">

                <!-- =========================
                     STATE UNIVERSITY OF SURABAYA
                ========================== -->

                <div class="edu-card left latest">

                    <div class="edu-logo">

                        <img
                            :src="unesaLogo"
                            alt="State University of Surabaya"
                        >

                    </div>

                    <div class="edu-content">

                        <small>2022 – 2026</small>

                        <h3>State University of Surabaya</h3>

                        <h4>Bachelor of English Education</h4>

                        <div class="edu-badges">

                            <span class="edu-badge success">

                                <i class="fa-solid fa-circle-check"></i>

                                Graduated

                            </span>

                            <span class="edu-badge">

                                <i class="fa-solid fa-bolt"></i>

                                Completed in 3.5 Years

                            </span>

                        </div>

                        <div class="edu-gpa">

                            <i class="fa-solid fa-award"></i>

                            <span>GPA 3.88 / 4.00</span>

                        </div>

                        <div class="edu-tags">

                            <span>English Language Teaching</span>

                            <span>Educational Technology</span>

                            <span>AI in Education</span>

                            <span>Research</span>

                        </div>

                    </div>

                </div>

                <!-- =========================
                     OPEN UNIVERSITY
                ========================== -->

                <div class="edu-card right latest">

                    <div class="edu-logo">

                        <img
                            :src="utLogo"
                            alt="Open University"
                        >

                    </div>

                    <div class="edu-content">

                        <small>2023 – Present</small>

                        <h3>Open University</h3>

                        <h4>Bachelor of Information Systems</h4>

                        <div class="edu-badges">

                            <span class="edu-badge info">

                                <i class="fa-solid fa-book-open"></i>

                                Currently Enrolled

                            </span>

                            <span class="edu-badge">

                                <i class="fa-solid fa-code-branch"></i>

                                Parallel Degree

                            </span>

                        </div>

                        <div class="edu-tags">

                            <span>Software Development</span>

                            <span>Database</span>

                            <span>Information Systems</span>

                            <span>Web Development</span>

                        </div>

                    </div>

                </div>

            </div>

            <!-- BRANCH: UNESA + UT bersatu jadi satu jalur menuju SMA -->

            <div class="timeline-branch">

                <span class="branch-bar"></span>

                <span class="branch-left"></span>

                <span class="branch-right"></span>

                <span class="branch-hub"></span>

            </div>

            <!-- SMA -->

            <div class="timeline-line"></div>

            <div class="edu-card center">

                <div class="edu-logo">

                        <img
                            :src="smaLogo"
                            alt="SMA Negeri 1 Tuban"
                        >

                    </div>

                <div class="edu-content">

                    <small>2018 – 2021</small>

                    <h3>SMA Negeri 1 Tuban</h3>

                    <h4>Social Major</h4>

                </div>

            </div>

            <!-- SMP -->

            <div class="timeline-line"></div>

            <div class="edu-card center">

                <div class="edu-logo">

                        <img
                            :src="smpLogo"
                            alt="SMP Negeri 5 Tuban"
                        >

                    </div>

                <div class="edu-content">

                    <small>2015 – 2018</small>

                    <h3>SMP Negeri 5 Tuban</h3>

                </div>

            </div>

            <!-- SD -->

            <div class="timeline-line"></div>

                <div class="edu-card center">

                    <div class="edu-logo">

                        <img
                            :src="sdLogo"
                            alt="SD Negeri Tasikmadu 1"
                        >

                    </div>

                    <div class="edu-content">

                        <small>2009 – 2015</small>

                        <h3>SD Negeri Tasikmadu 1</h3>

                    </div>

                </div>

            <div class="timeline-end"></div>

        </div>

    </div>

</section>

</template>

<script setup>

import unesaLogo from "@/assets/images/unesa.png"
import utLogo from "@/assets/images/ut.png"
import smaLogo from "@/assets/images/sma.png"
import smpLogo from "@/assets/images/smp.png"
import sdLogo from "@/assets/images/sd.png"

</script>