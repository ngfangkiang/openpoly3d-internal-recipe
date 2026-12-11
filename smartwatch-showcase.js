// Asset: smartwatch_showcase | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial Web3D smartwatch showcase on an anodized display plinth with OLED face,
// rotary crown, rear optical bio-sensor dome, interchangeable strap styles, and telemetry orbit ring.

export const meta = {
    id: 'smartwatch_showcase',
    name: 'Smartwatch Product Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'orbital_icon'],
    sceneTags: ['smartwatch', 'wearable', 'tech', 'ecommerce', 'product', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_slate', options: ['titanium_slate', 'midnight_obsidian', 'alpine_ceramic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        caseThickness: { type: 'number', group: 'proportion', default: 0.16, min: 0.12, max: 0.22, step: 0.02 },
        bandStyle: { type: 'select', group: 'structure', default: 'sport_loop', options: ['sport_loop', 'link_bracelet'] },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Pro Showcase', values: { colorway: 'titanium_slate', accentColor: '', caseThickness: 0.16, bandStyle: 'sport_loop', hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Ceramic Edition', values: { colorway: 'alpine_ceramic', accentColor: '', caseThickness: 0.12, bandStyle: 'sport_loop', hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Link Ultra', values: { colorway: 'midnight_obsidian', accentColor: '', caseThickness: 0.22, bandStyle: 'link_bracelet', hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night OLED Telemetry', values: { colorway: 'midnight_obsidian', accentColor: '#00E5FF', caseThickness: 0.18, bandStyle: 'sport_loop', hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Executive Link Display', values: { colorway: 'titanium_slate', accentColor: '#FF9E2C', caseThickness: 0.18, bandStyle: 'link_bracelet', hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['wireless_earbuds_showcase', 'pro_smartphone_showcase', 'vr_headset_showcase', 'minimal_desk_charger'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_slate', 'midnight_obsidian', 'alpine_ceramic'], 'titanium_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const caseThickness = clamp(options.caseThickness, 0.12, 0.22, 0.16);
    const bandStyle = pick(options.bandStyle, ['sport_loop', 'link_bracelet'], 'sport_loop');
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, caseThickness, bandStyle, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        titanium_slate: { body: '#C4CCD4', bezel: '#2E343E', strap: '#364152', plinth: '#232830', accent: '#FF6B2B', glow: '#00E5FF' },
        midnight_obsidian: { body: '#3C4450', bezel: '#1C2028', strap: '#262C36', plinth: '#1E222A', accent: '#2F6FD6', glow: '#00E5FF' },
        alpine_ceramic: { body: '#EDEAE4', bezel: '#4A525E', strap: '#3B8C5A', plinth: '#2A3038', accent: '#FF9E2C', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.titanium_slate;
    const glowHex = resolveHex(accentColor, pal.glow);
    const accentHex = resolveHex(accentColor, pal.accent);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.76 * S,
        plinthH: 0.15 * S,
        plinthD: 0.64 * S,
        caseW: 0.48 * S,
        caseH: 0.56 * S,
        caseD: caseThickness * S,
        watchY: 0.15 * S + 0.54 * S,
        strapW: 0.28 * S,
        loopBackZ: caseThickness * S * 0.5 + 0.34 * S,
        rCrown: 0.044 * S,
        rSensor: 0.115 * S,
        rOrb: 0.026 * S,
        rScrew: 0.012 * S
    });

    const matCase = makeMat('mat_watch_case', 'metal_hardware', {
        color: pal.body, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBezel = makeMat('mat_watch_bezel', 'secondary_trim', {
        color: pal.bezel, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.84
    });
    const matStrap = makeMat('mat_watch_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
    });
    const matPlinth = makeMat('mat_watch_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matAccent = makeMat('mat_watch_accent', 'primary_surface', {
        color: accentHex, roughness: 0.28, metalness: 0.46, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_watch_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_watch_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScreenDecal = makeCanvasDecal('mat_watch_oled_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0A0E15';
        ctx2d.fillRect(0, 0, w, h);

        ctx2d.strokeStyle = '#1E2A3A';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);

        ctx2d.fillStyle = '#8AA0B8';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('SUN 06', 44, 68, 180);

        ctx2d.fillStyle = '#3FB950';
        ctx2d.textAlign = 'right';
        ctx2d.fillText('94%', w - 44, 68, 120);

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 112px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('10:09', w * 0.5, 198, w - 72);

        const cx = w * 0.30;
        const cy = h * 0.66;
        const ringSpecs = [
            { r: 78, col: '#FF3B6B', end: Math.PI * 1.45 },
            { r: 58, col: '#3FB950', end: Math.PI * 1.15 },
            { r: 38, col: glowHex, end: Math.PI * 1.65 }
        ];
        for (const rs of ringSpecs) {
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rs.r, 0, Math.PI * 2);
            ctx2d.strokeStyle = '#1B2330';
            ctx2d.lineWidth = 14;
            ctx2d.stroke();

            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rs.r, -Math.PI * 0.5, -Math.PI * 0.5 + rs.end);
            ctx2d.strokeStyle = rs.col;
            ctx2d.lineCap = 'round';
            ctx2d.lineWidth = 14;
            ctx2d.stroke();
        }

        ctx2d.fillStyle = '#141C28';
        ctx2d.fillRect(w * 0.53, h * 0.50, w * 0.38, 150);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        const bx = w * 0.56;
        const by = h * 0.69;
        ctx2d.moveTo(bx, by);
        ctx2d.lineTo(bx + 26, by);
        ctx2d.lineTo(bx + 42, by - 36);
        ctx2d.lineTo(bx + 58, by + 22);
        ctx2d.lineTo(bx + 76, by - 48);
        ctx2d.lineTo(bx + 94, by + 12);
        ctx2d.lineTo(bx + 114, by);
        ctx2d.lineTo(bx + 148, by);
        ctx2d.stroke();

        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('72 BPM', w * 0.56, h * 0.59, 160);

        ctx2d.fillStyle = '#9FB3C8';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('8,420 STEPS · GPS LOCK', w * 0.5, h - 42, w - 80);
    }, {
        width: 512, height: 512, transparent: false, roughness: 0.14, metalness: 0.04,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_watch_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#11161F';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('CHRONO X PRO', 36, 76, w - 72);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.fillText('GRADE-5 TITANIUM · 100M WR', 36, 124, w - 72);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_slate;
        const g = rHex(applied.accentColor, p.glow);
        const a = rHex(applied.accentColor, p.accent);
        if (matByName.mat_watch_case) matByName.mat_watch_case.color.set(p.body);
        if (matByName.mat_watch_bezel) matByName.mat_watch_bezel.color.set(p.bezel);
        if (matByName.mat_watch_strap) matByName.mat_watch_strap.color.set(p.strap);
        if (matByName.mat_watch_plinth) matByName.mat_watch_plinth.color.set(p.plinth);
        if (matByName.mat_watch_accent) matByName.mat_watch_accent.color.set(a);
        if (matByName.mat_watch_glow) {
            matByName.mat_watch_glow.color.set(g);
            setDayEmissive(matByName.mat_watch_glow, g, 0.35);
            setNightEmissive(matByName.mat_watch_glow, g, 1.45);
        }
        if (matByName.mat_watch_oled_decal) {
            setDayEmissive(matByName.mat_watch_oled_decal, g, 0.35);
            setNightEmissive(matByName.mat_watch_oled_decal, g, 1.35);
        }
        if (matByName.mat_watch_plaque_decal) {
            setDayEmissive(matByName.mat_watch_plaque_decal, g, 0.28);
            setNightEmissive(matByName.mat_watch_plaque_decal, g, 1.25);
        }
    });

    // ---- 1. Display Plinth, Feet, Spec Plaque & Cradle Stand ----
    const plinth = markNamedPart(makeMesh(
        'watch_display_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.042 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, -0.08 * S);
    animGroup.add(plinth);

    const plinthTrim = makeMesh(
        'watch_plinth_top_plate',
        makeRoundedBox(L.plinthW * 0.88, 0.018 * S, L.plinthD * 0.86, 0.028 * S, 2, roleProfile.smoothness),
        matBezel
    );
    plinthTrim.position.set(0, L.plinthH + 0.008 * S, -0.08 * S);
    animGroup.add(plinthTrim);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`watch_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCase);
            foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, -0.08 * S + sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'watch_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.095 * S, 0.042 * S, 0.012 * S, 2, 2.6),
        matCase
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    mountSurfaceDecal('watch_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const cradleZ = -0.14 * S;
    const cradleY = L.watchY - L.caseH * 0.52;
    const standCollar = makeMesh(
        'watch_stand_collar',
        makeRoundedBox(0.20 * S, 0.036 * S, 0.18 * S, 0.016 * S, 2, roleProfile.smoothness),
        matCase
    );
    standCollar.position.set(0, L.plinthH + 0.022 * S, cradleZ);
    animGroup.add(standCollar);

    makeStrutBetween(
        'watch_stand_stem',
        [0, L.plinthH + 0.02 * S, cradleZ],
        [0, cradleY + 0.01 * S, cradleZ],
        [0.048 * S, 0.038 * S],
        matCase,
        { embed: 0.022 * S, radialSeg: 12, parent: animGroup }
    );

    const cradleSaddle = markNamedPart(makeMesh(
        'watch_stand_cradle',
        makeRoundedBox(L.strapW + 0.06 * S, 0.046 * S, 0.13 * S, 0.018 * S, 2, 2.5),
        matBezel
    ));
    cradleSaddle.position.set(0, cradleY, cradleZ);
    animGroup.add(cradleSaddle);

    for (const sx of [-1, 1]) {
        const cheek = makeMesh(
            `watch_cradle_cheek_${sx > 0 ? 'l' : 'r'}`,
            makeRoundedBox(0.026 * S, 0.075 * S, 0.10 * S, 0.008 * S, 2, 2.5),
            matCase
        );
        cheek.position.set(sx * (L.strapW * 0.5 + 0.022 * S), cradleY + 0.032 * S, cradleZ);
        animGroup.add(cheek);
    }

    // ---- 2. Hero Watch Case, Recessed OLED Display & Sapphire Crystal ----
    const watchCase = markNamedPart(makeMesh(
        'watch_main_case',
        makeRoundedBox(L.caseW, L.caseH, L.caseD, 0.105 * S, 3, 2.6),
        matCase
    ));
    watchCase.position.set(0, L.watchY, 0);
    animGroup.add(watchCase);

    const frontBezel = markNamedPart(makeMesh(
        'watch_front_bezel',
        makeRecessedPanel(L.caseW * 0.87, L.caseH * 0.88, 0.044 * S, 0.030 * S, 0.026 * S, 0.008 * S),
        matBezel
    ));
    frontBezel.position.set(0, L.watchY, L.caseD * 0.5 - 0.010 * S);
    animGroup.add(frontBezel);

    const oledBacking = markNamedPart(makeMesh(
        'watch_oled_backing',
        makeRoundedBox(L.caseW * 0.74, L.caseH * 0.76, 0.016 * S, 0.048 * S, 2, 2.6),
        matBezel
    ));
    oledBacking.position.set(0, L.watchY, L.caseD * 0.5 + 0.004 * S);
    animGroup.add(oledBacking);

    mountSurfaceDecal('watch_oled_face', oledBacking, matScreenDecal, [L.caseW * 0.70, L.caseH * 0.72], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const crystalLens = markNamedPart(makeMesh(
        'watch_sapphire_crystal',
        makeRoundedBox(L.caseW * 0.80, L.caseH * 0.82, 0.018 * S, 0.056 * S, 3, 2.6),
        matGlass,
        false
    ));
    crystalLens.position.set(0, L.watchY, L.caseD * 0.5 + 0.018 * S);
    animGroup.add(crystalLens);

    // ---- 3. Digital Crown, Action Button & Acoustic Grille ----
    const crownGuard = makeMesh(
        'watch_crown_guard',
        makeRoundedBox(0.038 * S, 0.25 * S, L.caseD * 0.62, 0.012 * S, 2, 2.5),
        matCase
    );
    crownGuard.position.set(L.caseW * 0.5 + 0.004 * S, L.watchY + 0.02 * S, 0);
    animGroup.add(crownGuard);

    const crownPivot = markNamedPart(mountPivotAtLocal('crown_pivot', animGroup, [L.caseW * 0.5 + 0.026 * S, L.watchY + 0.095 * S, 0], {
        role: 'dial_crown', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const crownGeo = makeLatheProfile([
        [0, -0.024 * S],
        [L.rCrown * 0.55, -0.024 * S],
        [L.rCrown * 0.55, -0.004 * S],
        [L.rCrown, 0.002 * S],
        [L.rCrown, 0.034 * S],
        [L.rCrown * 0.86, 0.042 * S],
        [0, 0.042 * S]
    ], 18);
    const crownMesh = makeMesh('watch_digital_crown', crownGeo, matCase);
    crownMesh.rotation.z = -Math.PI * 0.5;
    crownPivot.add(crownMesh);

    const crownAccentGeo = new THREE.TorusGeometry(L.rCrown * 0.86, 0.006 * S, 8, 18);
    const crownAccent = makeMesh('watch_crown_accent_ring', crownAccentGeo, matAccent);
    crownAccent.rotation.y = Math.PI * 0.5;
    crownAccent.position.set(0.036 * S, 0, 0);
    crownPivot.add(crownAccent);
    crownAccentGeo.dispose();

    const sideBtnR = makeMesh(
        'watch_side_button_r',
        makeRoundedBox(0.032 * S, 0.11 * S, L.caseD * 0.34, 0.010 * S, 2, 2.5),
        matBezel
    );
    sideBtnR.position.set(L.caseW * 0.5 + 0.012 * S, L.watchY - 0.085 * S, 0);
    animGroup.add(sideBtnR);

    const actionBtnL = markNamedPart(makeMesh(
        'watch_action_button_l',
        makeRoundedBox(0.036 * S, 0.13 * S, L.caseD * 0.38, 0.012 * S, 2, 2.5),
        matAccent
    ));
    actionBtnL.position.set(-L.caseW * 0.5 - 0.010 * S, L.watchY + 0.06 * S, 0);
    animGroup.add(actionBtnL);

    const speakerGrille = makeMesh(
        'watch_speaker_grille_l',
        makeRecessedPanel(0.030 * S, 0.12 * S, L.caseD * 0.44, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: '-x' }),
        matBezel
    );
    speakerGrille.position.set(-L.caseW * 0.5 + 0.006 * S, L.watchY - 0.08 * S, 0);
    animGroup.add(speakerGrille);

    // ---- 4. Rear Ceramic Caseback & Optical Bio-Sensor Dome (Back 3/4 Polish) ----
    const casebackPlate = markNamedPart(makeMesh(
        'watch_rear_caseback',
        makeRecessedPanel(L.caseW * 0.74, L.caseH * 0.76, 0.034 * S, 0.026 * S, 0.016 * S, 0.006 * S),
        matBezel
    ));
    casebackPlate.rotation.y = Math.PI;
    casebackPlate.position.set(0, L.watchY, -L.caseD * 0.5 + 0.008 * S);
    animGroup.add(casebackPlate);

    const sensorDomeGeo = makeLatheProfile([
        [0, 0],
        [L.rSensor, 0],
        [L.rSensor * 0.96, 0.016 * S],
        [L.rSensor * 0.72, 0.032 * S],
        [0, 0.038 * S]
    ], 20);
    const sensorDome = markNamedPart(makeMesh('watch_rear_sensor_dome', sensorDomeGeo, matPlinth));
    sensorDome.rotation.x = -Math.PI * 0.5;
    sensorDome.position.set(0, L.watchY, -L.caseD * 0.5 - 0.002 * S);
    animGroup.add(sensorDome);

    const ledGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const led = makeMesh(`watch_sensor_led_${i}`, ledGeo, matGlow, false);
        led.position.set(
            Math.cos(ang) * L.rSensor * 0.48,
            L.watchY + Math.sin(ang) * L.rSensor * 0.48,
            -L.caseD * 0.5 - 0.030 * S
        );
        animGroup.add(led);
    }
    ledGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(L.rScrew, L.rScrew, 0.012 * S, 8);
    for (const sx of [-1, 1]) {
        for (const sy of [-1, 1]) {
            const screw = makeMesh(`watch_caseback_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matCase);
            screw.rotation.x = Math.PI * 0.5;
            screw.position.set(sx * (L.caseW * 0.31), L.watchY + sy * (L.caseH * 0.32), -L.caseD * 0.5 - 0.006 * S);
            animGroup.add(screw);
        }
    }
    screwGeo.dispose();

    // ---- 5. Top & Bottom Lugs + Interchangeable Strap Loop ----
    for (const sy of [-1, 1]) {
        const lugY = L.watchY + sy * (L.caseH * 0.5 + 0.006 * S);
        for (const sx of [-1, 1]) {
            const lug = makeMesh(
                `watch_lug_${sy > 0 ? 'top' : 'bot'}_${sx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.056 * S, 0.072 * S, L.caseD * 0.58, 0.014 * S, 2, 2.5),
                matCase
            );
            lug.position.set(sx * (L.strapW * 0.5 + 0.018 * S), lugY, -0.010 * S);
            animGroup.add(lug);
        }
        makeStrutBetween(
            `watch_lug_bar_${sy > 0 ? 'top' : 'bot'}`,
            [-L.strapW * 0.5 - 0.01 * S, lugY + sy * 0.016 * S, -0.014 * S],
            [L.strapW * 0.5 + 0.01 * S, lugY + sy * 0.016 * S, -0.014 * S],
            0.014 * S,
            matBezel,
            { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
    }

    if (bandStyle === 'sport_loop') {
        const upperStrapPts = [
            [0, L.watchY + L.caseH * 0.48, -0.012 * S],
            [0, L.watchY + L.caseH * 0.55, -0.09 * S],
            [0, L.watchY + L.caseH * 0.46, -L.loopBackZ * 0.68],
            [0, L.watchY + 0.14 * S, -L.loopBackZ],
            [0, L.watchY - 0.10 * S, -L.loopBackZ]
        ];
        const lowerStrapPts = [
            [0, L.watchY + 0.02 * S, -L.loopBackZ - 0.014 * S],
            [0, L.watchY - 0.22 * S, -L.loopBackZ * 0.94],
            [0, L.watchY - L.caseH * 0.46, -L.loopBackZ * 0.62],
            [0, L.watchY - L.caseH * 0.54, -0.11 * S],
            [0, L.watchY - L.caseH * 0.48, -0.012 * S]
        ];

        const upperStrap = markNamedPart(makeMesh(
            'watch_strap_upper',
            makeTaperedTube(upperStrapPts, L.strapW * 0.5, 20, 12, { profile: 'strap', aspect: 0.24, widthHint: [1, 0, 0], capEnds: true }),
            matStrap
        ));
        const lowerStrap = markNamedPart(makeMesh(
            'watch_strap_lower',
            makeTaperedTube(lowerStrapPts, L.strapW * 0.48, 20, 12, { profile: 'strap', aspect: 0.24, widthHint: [1, 0, 0], capEnds: true }),
            matStrap
        ));
        animGroup.add(upperStrap, lowerStrap);

        const claspBuckle = markNamedPart(makeMesh(
            'watch_strap_buckle',
            makeRoundedBox(L.strapW + 0.036 * S, 0.095 * S, 0.048 * S, 0.012 * S, 2, 2.5),
            matCase
        ));
        claspBuckle.position.set(0, L.watchY - 0.04 * S, -L.loopBackZ - 0.006 * S);
        animGroup.add(claspBuckle);

        for (const [idx, ky] of [L.watchY + 0.07 * S, L.watchY - 0.15 * S].entries()) {
            const keeper = makeMesh(
                `watch_strap_keeper_${idx + 1}`,
                makeRoundedBox(L.strapW + 0.028 * S, 0.036 * S, 0.056 * S, 0.010 * S, 2, 2.4),
                matBezel
            );
            keeper.position.set(0, ky, -L.loopBackZ - 0.004 * S);
            animGroup.add(keeper);
        }

        const studGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.022 * S, 10);
        for (const [idx, sy] of [0.22 * S, -0.20 * S].entries()) {
            const stud = makeMesh(`watch_strap_pin_${idx + 1}`, studGeo, matAccent);
            stud.rotation.x = Math.PI * 0.5;
            stud.position.set(0, L.watchY + sy, -L.loopBackZ - 0.018 * S);
            animGroup.add(stud);
        }
        studGeo.dispose();
    } else {
        const linkCount = 12;
        const loopCenterZ = -L.loopBackZ * 0.52;
        const loopRy = L.caseH * 0.53;
        const loopRz = L.loopBackZ * 0.50;
        const outerLinkGeo = makeRoundedBox(L.strapW, 0.076 * S, 0.036 * S, 0.010 * S, 2, 2.4);
        const midLinkGeo = makeRoundedBox(L.strapW * 0.42, 0.080 * S, 0.042 * S, 0.008 * S, 2, 2.5);

        for (let i = 0; i < linkCount; i++) {
            const u = (i + 0.5) / linkCount;
            const theta = Math.PI * 0.5 + u * Math.PI;
            const py = L.watchY + Math.sin(theta) * loopRy;
            const pz = loopCenterZ + Math.cos(theta) * loopRz;
            const ty = Math.cos(theta) * loopRy;
            const tz = -Math.sin(theta) * loopRz;
            const tiltX = Math.atan2(tz, ty);

            const linkOuter = makeMesh(`watch_metal_link_${i + 1}`, outerLinkGeo, matCase);
            linkOuter.position.set(0, py, pz);
            linkOuter.rotation.x = -tiltX;
            animGroup.add(linkOuter);

            const linkMid = makeMesh(`watch_metal_midlink_${i + 1}`, midLinkGeo, matBezel);
            linkMid.position.set(0, py, pz);
            linkMid.rotation.x = -tiltX;
            animGroup.add(linkMid);
        }
        outerLinkGeo.dispose();
        midLinkGeo.dispose();

        const deployClasp = markNamedPart(makeMesh(
            'watch_deployment_clasp',
            makeRoundedBox(L.strapW + 0.032 * S, 0.14 * S, 0.052 * S, 0.012 * S, 2, 2.5),
            matBezel
        ));
        deployClasp.position.set(0, L.watchY, loopCenterZ - loopRz - 0.006 * S);
        animGroup.add(deployClasp);
    }

    // ---- 6. Optional Orbiting Telemetry Ring & Floating Sensor Nodes ----
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.watchY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
        }));
        const rOrbit = 0.46 * S;
        const orbitGeo = new THREE.TorusGeometry(rOrbit, 0.014 * S, 10, 32);
        const orbitMesh = makeMesh('watch_telemetry_orbit_ring', orbitGeo, matCase, false);
        orbitMesh.rotation.set(0.42, 0, -0.24);
        orbitMesh.userData.allowFloat = true;
        ringPivot.add(orbitMesh);
        orbitGeo.dispose();

        const orbGeo = new THREE.SphereGeometry(L.rOrb, 12, 10);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const node = makeMesh(`watch_orbit_node_${i + 1}`, orbGeo, i === 0 ? matGlow : matAccent, false);
            node.position.set(Math.cos(ang) * rOrbit, Math.sin(ang) * rOrbit, 0);
            node.userData.allowFloat = true;
            orbitMesh.add(node);
        }
        orbGeo.dispose();
    }

    // ---- 7. Standard Showcase Socket & Analytical Collider ----
    addSocket('label_anchor', animGroup, [0, L.watchY + L.caseH * 0.5 + 0.16 * S, 0], [0, 0, 0], {
        accepts: ['vfx_status']
    });
    addAutoCollider(animGroup, {
        name: 'col_smartwatch_showcase', type: 'box', parentNode: animGroup, layer: 'prop'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}