 function switchTab(tabId, navElement) {
            document.querySelectorAll('.section').forEach(el => el.classList.remove('active'));
            document.querySelectorAll('.nav li').forEach(el => el.classList.remove('active'));
            document.getElementById(tabId).classList.add('active');
            navElement.classList.add('active');
        }

        
        const svgs = {
            usr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>`,
            pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
            clk: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`
        };
        const scHTML = `
            <div class="subj-card">
                <div class="sc-top"><span>3 - 2 AY 25/26</span><span style="font-size:18px; cursor:pointer;">•••</span></div>
                <h3 class="sc-title">WebProg 2</h3><p class="sc-course">IT/CS</p>
                <div class="sc-row"><div class="sc-icon">${svgs.usr}</div> Prof. Charlton Hernandez</div>
                <div class="sc-row"><div class="sc-icon">${svgs.pin}</div> Comlab 1</div>
                <div class="sc-row"><div class="sc-icon">${svgs.clk}</div> 2:00 PM - 5:00 PM</div>
            </div>`;
        document.getElementById('subj-grid').innerHTML = scHTML.repeat(6);

       
        const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
        let mIdx = 2, year = 2026;

        function generateCalendar() {
            const container = document.getElementById('calendar-days');
            const today = new Date();
            const currMonth = new Date(year, mIdx, 1);
            const daysInMonth = new Date(year, mIdx + 1, 0).getDate();
            const firstDay = currMonth.getDay(); 

            container.innerHTML = '';

            
            for (let i = 0; i < firstDay; i++) {
                const empty = document.createElement('div');
                empty.className = 'cal-day';
                container.appendChild(empty);
            }

            
            for (let day = 1; day <= daysInMonth; day++) {
                const dayEl = document.createElement('div');
                dayEl.className = 'cal-day';
                dayEl.textContent = day;

                
                if (year === today.getFullYear() && mIdx === today.getMonth() && day === today.getDate()) {
                    const dot = document.createElement('div');
                    dot.className = 'dot green';
                    dayEl.appendChild(dot);
                }
                
                if ([12,16,17,18,19].includes(day)) {
                    const dot = document.createElement('div');
                    dot.className = 'dot yellow';
                    dayEl.appendChild(dot);
                }

                container.appendChild(dayEl);
            }
        }

        function navMonth(dir) {
            mIdx += dir;
            if(mIdx > 11) { mIdx = 0; year++; } 
            else if(mIdx < 0) { mIdx = 11; year--; }
            document.getElementById('s-month').innerText = months[mIdx];
            document.getElementById('s-year').innerText = year;
            generateCalendar();
        }

        
        document.addEventListener('DOMContentLoaded', generateCalendar);

    
        let isEditing = false;
        function toggleEditMode() {
            const btn = document.getElementById('btn-edit-prof');
            const fields = document.querySelectorAll('.info-value');
            const avatarWrapper = document.getElementById('avatar-container');
            
            if (!isEditing) {
                
                btn.innerText = 'Save Profile';
                btn.classList.add('saving');
                avatarWrapper.classList.add('editable'); 
                
                fields.forEach(f => {
                    const txt = f.innerText;
                    f.innerHTML = `<input type="text" value="${txt}" class="edit-input" />`;
                });
            } else {
               
                btn.innerText = 'Edit Profile';
                btn.classList.remove('saving');
                avatarWrapper.classList.remove('editable'); 
                
                fields.forEach(f => {
                    const input = f.querySelector('input');
                    if (input) f.innerText = input.value;
                });
            }
            isEditing = !isEditing;
        }

        
        function triggerFileUpload() {
            if(isEditing) {
                document.getElementById('file-upload').click();
            }
        }

        function previewImage(event) {
            const file = event.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const img = document.getElementById('profile-img-preview');
                    img.src = e.target.result;
                    img.style.display = 'block';
                    
                    document.querySelector('.user-card-img').style.backgroundImage = `url(${e.target.result})`;
                    document.querySelector('.user-card-img').style.backgroundSize = 'cover';
                }
                reader.readAsDataURL(file);
            }
        }