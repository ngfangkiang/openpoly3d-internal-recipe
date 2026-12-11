// Asset: folded_page_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Vinyl Chibi SaaS 3D Icon

export const meta = {
    id: 'folded_page_icon',
    name: 'Folded Page 3D UI Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'document_badge'],
    sceneTags: ['ui', 'icon', 'document', 'page', 'folded', 'saas', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saas_cobalt', options: ['saas_cobalt', 'mint_docs', 'amber_archive', 'obsidian_pro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.18, min: 0.15, max: 0.25, step: 0.02 },
        lineCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 5, step: 1 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'SaaS Cobalt Document', values: { colorway: 'saas_cobalt', accentColor: '', extrudeDepth: 0.18, lineCount: 4, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Mint Page', values: { colorway: 'mint_docs', accentColor: '', extrudeDepth: 0.15, lineCount: 2, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Amber Archive', values: { colorway: 'amber_archive', accentColor: '', extrudeDepth: 0.25, lineCount: 5, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Obsidian Telemetry', values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', extrudeDepth: 0.19, lineCount: 4, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Amber Dossier', values: { colorway: 'amber_archive', accentColor: '#FF9E2C', extrudeDepth: 0.21, lineCount: 3, hasPedestal: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['folder_stack_icon', 'cloud_sync_badge_icon', 'shield_verified_icon', 'gear_settings_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saas_cobalt', 'mint_docs', 'amber_archive', 'obsidian_pro'], 'saas_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.15, 0.25, 0.18);
    const lineCount = clampInt(options.lineCount, 2, 5, 4);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, lineCount, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        saas_cobalt: { page: '#EDF3FA', fold: '#D2E2F7', metal: '#2F6FD6', plinth: '#232833', line: '#526580', glow: '#00E5FF', label: 'DOC.V1' },
        mint_docs: { page: '#ECF8F4', fold: '#CBECE0', metal: '#3B8C5A', plinth: '#222E2C', line: '#4E7366', glow: '#3FB950', label: 'NOTES' },
        amber_archive: { page: '#FAF3E6', fold: '#EEDAB8', metal: '#D4A24C', plinth: '#2C241E', line: '#7A6248', glow: '#FF9E2C', label: 'ARCHIVE' },
        obsidian_pro: { page: '#343B48', fold: '#475163', metal: '#98A8BC', plinth: '#1B1F27', line: '#7E8DA3', glow: '#00E5FF', label: 'SPEC.IO' }
    };
    const pal = PALETTES[colorway] || PALETTES.saas_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const pageW = 0.74 * S;
    const pageH = 0.92 * S;
    const pageD = extrudeDepth * S;
    const plinthH = 0.15 * S;
    const stemH = 0.14 * S;
    const pageCenterY = hasPedestal ? (plinthH + stemH + pageH * 0.5) : 0;

    const L = strictLayout({
        S,
        plinthW: 0.76 * S,
        plinthH,
        plinthD: 0.54 * S,
        stemH,
        pageW,
        pageH,
        pageD,
        halfW: pageW * 0.5,
        halfH: pageH * 0.5,
        halfD: pageD * 0.5,
        foldSize: 0.24 * S,
        pageCenterY,
        rSeal: 0.072 * S,
        rOrbit: 0.62 * S,
        rPip: 0.028 * S,
        rStud: 0.018 * S,
        rBullet: 0.020 * S,
        lineCount
    });

    const matPage = makeMat('mat_page_body', 'primary_surface', {
        color: pal.page, roughness: 0.42, metalness: 0.04, hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.25
    });
    const matFold = makeMat('mat_page_fold', 'cloth_accent', {
        color: pal.fold, roughness: 0.48, metalness: 0.04, hdrClearcoat: 0.20
    });
    const matMetal = makeMat('mat_ui_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_ui_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matLine = makeMat('mat_page_line', 'secondary_trim', {
        color: pal.line, roughness: 0.34, metalness: 0.18, hdrMetalness: 0.35
    });
    const matGlow = makeMat('mat_ui_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saas_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_page_body) matByName.mat_page_body.color.set(p.page);
        if (matByName.mat_page_fold) matByName.mat_page_fold.color.set(p.fold);
        if (matByName.mat_ui_metal) matByName.mat_ui_metal.color.set(p.metal);
        if (matByName.mat_ui_plinth) matByName.mat_ui_plinth.color.set(p.plinth);
        if (matByName.mat_page_line) matByName.mat_page_line.color.set(p.line);
        if (matByName.mat_ui_glow) {
            matByName.mat_ui_glow.color.set(g);
            setDayEmissive(matByName.mat_ui_glow, g, 0.35);
            setNightEmissive(matByName.mat_ui_glow, g, 1.50);
        }
        if (matByName.mat_ui_plaque_decal) {
            setDayEmissive(matByName.mat_ui_plaque_decal, g, 0.25);
            setNightEmissive(matByName.mat_ui_plaque_decal, g, 1.25);
        }
    });

    // 1. Primary Silhouette: Beveled Folded-Corner Page Slab
    const pageBevel = 0.016 * S;
    const pagePts = [
        [-L.halfW, -L.halfH],
        [L.halfW, -L.halfH],
        [L.halfW, L.halfH - L.foldSize],
        [L.halfW - L.foldSize, L.halfH],
        [-L.halfW, L.halfH]
    ];
    const pageBodyGeo = makeBeveledExtrude(pagePts, L.pageD - pageBevel * 2, pageBevel, {
        axis: 'z', cornerRadius: 0.052 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14
    });
    const pageBody = markNamedPart(makeMesh('page_body_main', pageBodyGeo, matPage));
    pageBody.position.set(0, L.pageCenterY, 0);
    animGroup.add(pageBody);

    // 2. Folded Dog-Ear Flap + Diagonal Crease Pin + Rear Notch Backing
    const flapBevel = 0.006 * S;
    const flapPts = [
        [0, 0],
        [L.foldSize, 0],
        [0, L.foldSize]
    ];
    const flapGeo = makeBeveledExtrude(flapPts, 0.022 * S, flapBevel, {
        axis: 'z', cornerRadius: 0.026 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.16
    });
    const dogEarFlap = markNamedPart(makeMesh('page_dog_ear_flap', flapGeo, matFold));
    dogEarFlap.position.set(L.halfW - L.foldSize, L.pageCenterY + L.halfH - L.foldSize, L.halfD + 0.009 * S);
    animGroup.add(dogEarFlap);

    const diagLen = Math.hypot(L.foldSize, L.foldSize) * 0.94;
    const creaseBar = makeMesh('page_fold_crease_bar', makeRoundedBox(diagLen, 0.024 * S, 0.026 * S, 0.008 * S, 2, roleProfile.smoothness), matMetal);
    creaseBar.position.set(L.halfW - L.foldSize * 0.5, L.pageCenterY + L.halfH - L.foldSize * 0.5, L.halfD + 0.012 * S);
    creaseBar.rotation.z = -Math.PI * 0.25;
    animGroup.add(creaseBar);

    const notchShadowGeo = makeBeveledExtrude(flapPts, L.pageD * 0.48, 0.005 * S, {
        axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 2, bevelSegments: 2, smoothBevel: true
    });
    const notchShadow = makeMesh('page_fold_shadow_wedge', notchShadowGeo, matPlinth);
    notchShadow.position.set(L.halfW - L.foldSize - 0.006 * S, L.pageCenterY + L.halfH - L.foldSize - 0.006 * S, -0.004 * S);
    animGroup.add(notchShadow);

    // 3. Left Spine Trim Bar & 3 Chunky Binder Clasps
    const spineBar = markNamedPart(makeMesh('page_spine_bar', makeRoundedBox(0.044 * S, L.pageH * 0.84, L.pageD * 0.72, 0.014 * S, 2, roleProfile.smoothness), matMetal));
    spineBar.position.set(-L.halfW - 0.006 * S, L.pageCenterY, 0);
    animGroup.add(spineBar);

    const claspGeo = makeRoundedBox(0.056 * S, 0.052 * S, L.pageD * 0.92, 0.014 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 3; i++) {
        const cy = L.pageCenterY + (i - 1) * (L.pageH * 0.28);
        const clasp = makeMesh(`page_spine_clasp_${i}`, claspGeo, matPlinth);
        clasp.position.set(-L.halfW - 0.008 * S, cy, 0);
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // 4. Front Face Sandwich Recess, Header Badge, Core Gem & 3D Text Bars
    const frontRecessW = L.pageW * 0.78;
    const frontRecessH = L.pageH * 0.56;
    const frontRecessY = L.pageCenterY - L.pageH * 0.11;
    const frontRecess = markNamedPart(makeMesh(
        'page_front_recess',
        makeRecessedPanel(frontRecessW, frontRecessH, 0.036 * S, 0.030 * S, 0.018 * S, 0.007 * S),
        matPlinth
    ));
    frontRecess.position.set(0, frontRecessY, L.halfD + 0.008 * S);
    animGroup.add(frontRecess);

    const headerCard = markNamedPart(makeMesh('page_header_card', makeRoundedBox(0.34 * S, 0.12 * S, 0.022 * S, 0.010 * S, 2, roleProfile.smoothness), matMetal));
    headerCard.position.set(-L.halfW * 0.34, L.pageCenterY + L.halfH * 0.62, L.halfD + 0.006 * S);
    animGroup.add(headerCard);

    const matHeaderDecal = makeCanvasDecal('mat_page_header_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(14, 14, 14, h - 28);
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.label, 46, h * 0.52, w - 64);
    }, {
        width: 512, height: 180, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('page_header_label', headerCard, matHeaderDecal, [0.29 * S, 0.088 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.halfW * 0.34 + 0.21 * S, L.pageCenterY + L.halfH * 0.62, L.halfD + 0.032 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    }));
    corePivot.add(makeMesh('page_status_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))), matGlow, false));

    const lineWidths = [0.40, 0.35, 0.38, 0.28, 0.33];
    const lineSpanH = frontRecessH * 0.66;
    const bulletGeo = new THREE.SphereGeometry(L.rBullet, 10, 8);
    for (let i = 0; i < L.lineCount; i++) {
        const frac = L.lineCount === 1 ? 0.5 : i / (L.lineCount - 1);
        const ly = frontRecessY + lineSpanH * 0.5 - frac * lineSpanH;
        const barW = lineWidths[i % lineWidths.length] * S;
        const leftAnchorX = -frontRecessW * 0.38;

        const bullet = makeMesh(`page_line_bullet_${i}`, bulletGeo, i === 0 ? matGlow : matMetal);
        bullet.position.set(leftAnchorX, ly, L.halfD + 0.017 * S);
        animGroup.add(bullet);

        const bar = makeMesh(`page_line_bar_${i}`, makeRoundedBox(barW, 0.034 * S, 0.022 * S, 0.010 * S, 2, roleProfile.smoothness), matLine);
        bar.position.set(leftAnchorX + 0.044 * S + barW * 0.5, ly, L.halfD + 0.017 * S);
        animGroup.add(bar);
    }
    bulletGeo.dispose();

    // 5. Verified Seal Medallion (Closed Lathe + Circular Decal)
    const sealGeo = makeLatheProfile([
        [0, 0],
        [L.rSeal, 0],
        [L.rSeal, 0.014 * S],
        [L.rSeal * 0.86, 0.022 * S],
        [0, 0.022 * S]
    ], 20);
    const sealMesh = markNamedPart(makeMesh('page_seal_medallion', sealGeo, matMetal));
    sealMesh.rotation.x = Math.PI * 0.5;
    sealMesh.position.set(L.halfW * 0.50, frontRecessY - frontRecessH * 0.32, L.halfD + 0.008 * S);
    animGroup.add(sealMesh);

    const matSealDecal = makeCanvasDecal('mat_page_seal_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141B26';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 20;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.52);
        ctx2d.lineTo(w * 0.44, h * 0.66);
        ctx2d.lineTo(w * 0.72, h * 0.36);
        ctx2d.stroke();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
    });
    const sealDecalDiam = L.rSeal * 1.54;
    mountSurfaceDecal('page_seal_check', sealMesh, matSealDecal, [sealDecalDiam, sealDecalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // 6. Back 3/4 Structural Detail (Rear Recessed Bay, Grip Ribs, Corner Bolts, Bracket)
    const rearRecess = markNamedPart(makeMesh(
        'page_rear_recess',
        makeRecessedPanel(L.pageW * 0.62, L.pageH * 0.48, 0.036 * S, 0.028 * S, 0.018 * S, 0.006 * S),
        matPlinth
    ));
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(-0.02 * S, L.pageCenterY - 0.04 * S, -L.halfD - 0.008 * S);
    animGroup.add(rearRecess);

    const rearRibGeo = makeRoundedBox(L.pageW * 0.44, 0.028 * S, 0.018 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (let i = 0; i < 3; i++) {
        const rib = makeMesh(`page_rear_rib_${i}`, rearRibGeo, matMetal);
        rib.position.set(-0.02 * S, L.pageCenterY - 0.04 * S + (i - 1) * 0.095 * S, -L.halfD - 0.015 * S);
        animGroup.add(rib);
    }
    rearRibGeo.dispose();

    const studGeo = new THREE.CylinderGeometry(L.rStud, L.rStud, 0.018 * S, 6);
    const studCoords = [
        [-L.halfW * 0.72, L.halfH * 0.78],
        [-L.halfW * 0.72, -L.halfH * 0.78],
        [L.halfW * 0.72, -L.halfH * 0.78],
        [L.halfW * 0.24, L.halfH * 0.78]
    ];
    for (const [idx, [sx, sy]] of studCoords.entries()) {
        const stud = makeMesh(`page_rear_bolt_${idx}`, studGeo, matMetal);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(sx, L.pageCenterY + sy, -L.halfD - 0.004 * S);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const rearBracket = makeMesh('page_rear_bracket', makeRoundedBox(0.24 * S, 0.09 * S, 0.034 * S, 0.010 * S, 2, roleProfile.smoothness), matMetal);
    rearBracket.position.set(0, L.pageCenterY - L.halfH * 0.74, -L.halfD - 0.008 * S);
    animGroup.add(rearBracket);

    // 7. Orbiting Accent Ring & Data Pips (Pure-Data Idle Motion)
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.pageCenterY, 0], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.7 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, 8, 32);
    const orbitRing = makeMesh('page_orbit_ring', ringGeo, matMetal, false);
    orbitRing.rotation.set(1.18, 0.22, -0.35);
    orbitRing.userData.allowFloat = true;
    ringPivot.add(orbitRing);
    ringGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(L.rPip, 10, 8);
    for (const [idx, ang] of [0.35, Math.PI + 0.35].entries()) {
        const pip = makeMesh(`page_orbit_pip_${idx}`, pipGeo, matGlow, false);
        const localPos = new THREE.Vector3(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
        localPos.applyEuler(orbitRing.rotation);
        pip.position.copy(localPos);
        pip.userData.allowFloat = true;
        ringPivot.add(pip);
    }
    pipGeo.dispose();

    // 8. Optional Weighted Showcase Pedestal & Spec Plaque
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const stem = markNamedPart(makeMesh('showcase_stem', makeRoundedBox(0.14 * S, L.stemH + 0.04 * S, 0.13 * S, 0.022 * S, 2, roleProfile.smoothness), matMetal));
        stem.position.set(0, L.plinthH + L.stemH * 0.5, 0);
        animGroup.add(stem);

        const collarGeo = makeRoundedBox(0.22 * S, 0.032 * S, 0.20 * S, 0.012 * S, 2, roleProfile.smoothness);
        const collarBot = makeMesh('showcase_collar_bot', collarGeo, matPage);
        collarBot.position.set(0, L.plinthH + 0.014 * S, 0);
        const collarTop = makeMesh('showcase_collar_top', collarGeo, matPage);
        collarTop.position.set(0, L.plinthH + L.stemH - 0.008 * S, 0);
        animGroup.add(collarBot, collarTop);
        collarGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.32 * S, 0.088 * S, 0.040 * S, 0.011 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_ui_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#11161F';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 46px sans-serif';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('FOLDED PAGE', 36, h * 0.38, w - 72);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(36, h * 0.68, w * 0.42, 14);
        }, {
            width: 512, height: 150, transparent: false,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.27 * S, 0.064 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    addSocket('label_anchor', animGroup, [0, L.pageCenterY + L.halfH + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_folded_page_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}