// Asset: ui_gold_coin_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center
// Sculpted 3D coin icon with reeded rim, dual-face embossed emblems, orbit halo, and showcase plinth.

export const meta = {
    id: 'ui_gold_coin_icon',
    name: '3D Coin Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'currency_badge'],
    sceneTags: ['ui', 'icon', 'coin', 'gold', 'fintech', 'reward', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'saas_cobalt', 'cyber_platinum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        coinThickness: { type: 'number', group: 'proportion', default: 0.16, min: 0.14, max: 0.24, step: 0.02 },
        emblemStyle: { type: 'select', group: 'structure', default: 'star_crest', options: ['star_crest', 'crown_gem', 'hex_vault'] },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Star Coin', values: { colorway: 'royal_gold', accentColor: '', coinThickness: 0.16, emblemStyle: 'star_crest', hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Cobalt Vault Coin', values: { colorway: 'saas_cobalt', accentColor: '', coinThickness: 0.14, emblemStyle: 'hex_vault', hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Crown Coin', values: { colorway: 'royal_gold', accentColor: '', coinThickness: 0.24, emblemStyle: 'crown_gem', hasOrbitRing: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Cyber Platinum Coin', values: { colorway: 'cyber_platinum', accentColor: '#00E5FF', coinThickness: 0.18, emblemStyle: 'hex_vault', hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Clean Platinum Crown Coin', values: { colorway: 'cyber_platinum', accentColor: '#FF9E2C', coinThickness: 0.20, emblemStyle: 'crown_gem', hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_wallet_badge_icon', 'ui_diamond_gem_icon', 'ui_piggy_bank_icon', 'ui_shield_trust_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'saas_cobalt', 'cyber_platinum'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const coinThickness = clamp(options.coinThickness, 0.14, 0.24, 0.16);
    const emblemStyle = pick(options.emblemStyle, ['star_crest', 'crown_gem', 'hex_vault'], 'star_crest');
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, coinThickness, emblemStyle, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        royal_gold: {
            coin: '#E0AE46',
            field: '#C48A28',
            trim: '#F6D98B',
            plinth: '#262328',
            glow: '#FF9E2C',
            label: 'GOLD COIN',
            sublabel: '24K • MINT V1'
        },
        saas_cobalt: {
            coin: '#3E82F7',
            field: '#255AC0',
            trim: '#DCE7F7',
            plinth: '#222834',
            glow: '#00E5FF',
            label: 'SAAS CREDIT',
            sublabel: 'TOKEN • V1.0'
        },
        cyber_platinum: {
            coin: '#CBD5E1',
            field: '#8F9EB0',
            trim: '#4A5568',
            plinth: '#1E242E',
            glow: '#00E5FF',
            label: 'PLATINUM',
            sublabel: 'VAULT • SERIES 1'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.74 * S,
        plinthH: 0.15 * S,
        plinthD: 0.56 * S,
        deckW: 0.64 * S,
        deckH: 0.036 * S,
        deckD: 0.46 * S,
        spindleH: 0.16 * S,
        rSpindle: 0.058 * S,
        rCoin: 0.41 * S,
        rField: 0.325 * S,
        coinDepth: coinThickness * S,
        fieldRecess: 0.022 * S,
        rOrbit: 0.53 * S,
        coinCenterY: (0.15 + 0.036 + 0.13 + 0.41) * S
    });

    const matCoin = makeMat('mat_coin_metal', 'metal_hardware', {
        color: pal.coin, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.45
    });
    const matField = makeMat('mat_coin_field', 'primary_surface', {
        color: pal.field, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.72, aoAxis: 'radial_z'
    });
    const matTrim = makeMat('mat_coin_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_coin_plinth', 'stone_mineral', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_coin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_coin_metal) matByName.mat_coin_metal.color.set(p.coin);
        if (matByName.mat_coin_field) matByName.mat_coin_field.color.set(p.field);
        if (matByName.mat_coin_trim) matByName.mat_coin_trim.color.set(p.trim);
        if (matByName.mat_coin_plinth) matByName.mat_coin_plinth.color.set(p.plinth);
        if (matByName.mat_coin_glow) {
            matByName.mat_coin_glow.color.set(g);
            setDayEmissive(matByName.mat_coin_glow, g, 0.35);
            setNightEmissive(matByName.mat_coin_glow, g, 1.50);
        }
    });

    // ---- 1. Showcase Plinth & Spec Plaque ----
    const plinth = markNamedPart(makeMesh('coin_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
    plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
    animGroup.add(plinth);

    const plinthDeck = markNamedPart(makeMesh('coin_plinth_deck', makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.014 * S, 2, roleProfile.smoothness), matTrim));
    plinthDeck.position.set(0, L.plinthH + 0.016 * S + L.deckH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinthDeck);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`coin_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
            foot.position.set(sx * (L.plinthW * 0.38), 0.014 * S, sz * (L.plinthD * 0.36));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('coin_plaque_bezel', makeRoundedBox(0.32 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6), matTrim));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_coin_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F8FAFC';
        ctx2d.font = 'bold 46px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.label, 38, h * 0.40, w - 76);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.fillText(pal.sublabel, 38, h * 0.74, w - 76);
    }, {
        width: 512, height: 160, transparent: false,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('coin_plaque_face', plaqueBezel, matPlaque, [0.275 * S, 0.068 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    // ---- 2. Display Spindle & Cradle ----
    const deckTopY = L.plinthH + 0.016 * S + L.deckH - 0.006 * S;
    const spindleProfile = [
        [0, 0],
        [L.rSpindle * 1.45, 0],
        [L.rSpindle * 1.38, 0.024 * S],
        [L.rSpindle * 0.92, 0.044 * S],
        [L.rSpindle * 0.85, L.spindleH - 0.032 * S],
        [L.rSpindle * 1.28, L.spindleH - 0.014 * S],
        [L.rSpindle * 1.20, L.spindleH],
        [0, L.spindleH]
    ];
    const spindle = markNamedPart(makeMesh('coin_pedestal_spindle', makeLatheProfile(spindleProfile, lodSeg(20, 12)), matCoin));
    spindle.position.set(0, deckTopY - 0.008 * S, 0);
    animGroup.add(spindle);

    const cradleCollarGeo = makeRoundedBox(0.24 * S, 0.032 * S, 0.16 * S, 0.012 * S, 2, roleProfile.smoothness);
    const cradleCollar = makeMesh('coin_spindle_collar', cradleCollarGeo, matPlinth);
    cradleCollar.position.set(0, deckTopY + 0.014 * S, 0);
    animGroup.add(cradleCollar);
    cradleCollarGeo.dispose();

    for (const sx of [-1, 1]) {
        const fin = makeMesh(`coin_cradle_fin_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.038 * S, 0.082 * S, 0.068 * S, 0.010 * S, 2, roleProfile.smoothness), matTrim);
        fin.position.set(sx * 0.095 * S, deckTopY + 0.065 * S, 0);
        fin.rotation.z = -sx * 0.24;
        animGroup.add(fin);
    }

    // ---- 3. Rotating Coin Core Pivot ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coinCenterY, 0], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfD = L.coinDepth * 0.5;
    const fieldHalfD = halfD - L.fieldRecess;
    const coinLathePts = [
        [0, -fieldHalfD],
        [L.rField, -fieldHalfD],
        [L.rField + 0.016 * S, -halfD],
        [L.rCoin - 0.022 * S, -halfD],
        [L.rCoin, -halfD + 0.022 * S],
        [L.rCoin, halfD - 0.022 * S],
        [L.rCoin - 0.022 * S, halfD],
        [L.rField + 0.016 * S, halfD],
        [L.rField, fieldHalfD],
        [0, fieldHalfD]
    ];
    const coinDiscGeo = makeLatheProfile(coinLathePts, lodSeg(36, 20), null, 38);
    coinDiscGeo.rotateX(Math.PI * 0.5);
    const coinDisc = markNamedPart(makeMesh('coin_disc_body', coinDiscGeo, matCoin));
    corePivot.add(coinDisc);

    // Front & rear satin field plates (clean flat hosts for circular mint decals)
    const fieldPlateDepth = 0.014 * S;
    const fieldPlatePts = [
        [0, -fieldPlateDepth * 0.5],
        [L.rField - 0.006 * S, -fieldPlateDepth * 0.5],
        [L.rField - 0.006 * S, fieldPlateDepth * 0.5],
        [0, fieldPlateDepth * 0.5]
    ];
    const fieldPlateGeo = makeLatheProfile(fieldPlatePts, lodSeg(32, 18), null, 45);
    fieldPlateGeo.rotateX(Math.PI * 0.5);

    const fieldPlateF = markNamedPart(makeMesh('coin_field_plate_f', fieldPlateGeo, matField));
    fieldPlateF.position.set(0, 0, fieldHalfD + 0.001 * S);
    const fieldPlateB = markNamedPart(makeMesh('coin_field_plate_b', fieldPlateGeo, matField));
    fieldPlateB.position.set(0, 0, -(fieldHalfD + 0.001 * S));
    corePivot.add(fieldPlateF, fieldPlateB);
    fieldPlateGeo.dispose();

    // Circular radial sunburst + mint ring decals on both faces
    const matFaceDecal = makeCanvasDecal('mat_coin_face_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255, 248, 220, 0.72)';
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
        ctx2d.stroke();

        ctx2d.fillStyle = 'rgba(255, 248, 220, 0.78)';
        for (let i = 0; i < 24; i++) {
            const ang = (i / 24) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.arc(cx + Math.cos(ang) * r * 0.82, cy + Math.sin(ang) * r * 0.82, 6, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx2d.lineWidth = 5;
        for (let i = 0; i < 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(ang) * r * 0.32, cy + Math.sin(ang) * r * 0.32);
            ctx2d.lineTo(cx + Math.cos(ang) * r * 0.72, cy + Math.sin(ang) * r * 0.72);
            ctx2d.stroke();
        }
    }, { size: 512, clipCircle: true, roughness: 0.30, metalness: 0.35 });

    const decalDia = (L.rField - 0.008 * S) * 1.82;
    mountSurfaceDecal('coin_face_decal_f', fieldPlateF, matFaceDecal, [decalDia, decalDia], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot });
    mountSurfaceDecal('coin_face_decal_b', fieldPlateB, matFaceDecal, [decalDia, decalDia], { face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: corePivot });

    // Raised inner bezel rings (front + rear)
    const bezelRingGeo = new THREE.TorusGeometry(L.rField + 0.008 * S, 0.016 * S, lodSeg(10, 6), lodSeg(32, 18));
    const bezelF = makeMesh('coin_rim_bezel_f', bezelRingGeo, matTrim);
    bezelF.position.set(0, 0, halfD - 0.006 * S);
    const bezelB = makeMesh('coin_rim_bezel_b', bezelRingGeo, matTrim);
    bezelB.position.set(0, 0, -(halfD - 0.006 * S));
    corePivot.add(bezelF, bezelB);
    bezelRingGeo.dispose();

    // 12 chunky milled edge ridges around the coin perimeter
    const toothCount = 12;
    const toothGeo = makeRoundedBox(0.028 * S, 0.056 * S, L.coinDepth * 0.74, 0.008 * S, 2, 2.4);
    for (let i = 0; i < toothCount; i++) {
        const ang = (i / toothCount) * Math.PI * 2;
        const tooth = makeMesh(`coin_rim_tooth_${i}`, toothGeo, matTrim);
        tooth.position.set(Math.cos(ang) * (L.rCoin - 0.004 * S), Math.sin(ang) * (L.rCoin - 0.004 * S), 0);
        tooth.rotation.z = ang;
        corePivot.add(tooth);
    }
    toothGeo.dispose();

    // ---- 4. Sculpted Dual-Face Center Emblems (Structure Knob) ----
    const emblemDepth = 0.032 * S;
    const emblemZ = fieldHalfD + fieldPlateDepth * 0.5 + 0.006 * S;
    let emblemGeo = null;
    if (emblemStyle === 'star_crest') {
        const starPts = [];
        const rOuter = 0.215 * S;
        const rInner = 0.095 * S;
        for (let i = 0; i < 10; i++) {
            const ang = Math.PI * 0.5 + (i / 10) * Math.PI * 2;
            const rr = i % 2 === 0 ? rOuter : rInner;
            starPts.push([Math.cos(ang) * rr, Math.sin(ang) * rr]);
        }
        emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, emblemDepth, 0.010 * S, { bevelSegments: 3, cornerRadius: 0.010 * S }));
    } else if (emblemStyle === 'crown_gem') {
        const crownPts = [
            [-0.19 * S, -0.12 * S],
            [0.19 * S, -0.12 * S],
            [0.21 * S, 0.10 * S],
            [0.10 * S, 0.01 * S],
            [0.0, 0.17 * S],
            [-0.10 * S, 0.01 * S],
            [-0.21 * S, 0.10 * S]
        ];
        emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, emblemDepth, 0.010 * S, { bevelSegments: 3, cornerRadius: 0.010 * S }));
    } else {
        const hexPts = [];
        const rHex = 0.205 * S;
        for (let i = 0; i < 6; i++) {
            const ang = Math.PI / 6 + (i / 6) * Math.PI * 2;
            hexPts.push([Math.cos(ang) * rHex, Math.sin(ang) * rHex]);
        }
        const holePts = [];
        const rHole = 0.108 * S;
        for (let i = 5; i >= 0; i--) {
            const ang = Math.PI / 6 + (i / 6) * Math.PI * 2;
            holePts.push([Math.cos(ang) * rHole, Math.sin(ang) * rHole]);
        }
        emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, emblemDepth, 0.010 * S, { bevelSegments: 3, cornerRadius: 0.014 * S, holes: [holePts] }));
    }

    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const studGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);

    for (const sz of [1, -1]) {
        const tag = sz > 0 ? 'f' : 'b';
        const emblemMesh = markNamedPart(makeMesh(`coin_emblem_${tag}`, emblemGeo, matTrim));
        emblemMesh.position.set(0, 0, sz * emblemZ);
        if (sz < 0) emblemMesh.rotation.y = Math.PI;
        corePivot.add(emblemMesh);

        const gemMesh = makeMesh(`coin_emblem_gem_${tag}`, gemGeo, matGlow, false);
        gemMesh.position.set(0, emblemStyle === 'crown_gem' ? -0.02 * S : 0, sz * (emblemZ + (emblemStyle === 'hex_vault' ? 0.012 * S : emblemDepth * 0.58)));
        gemMesh.scale.set(1, 1, 0.55);
        corePivot.add(gemMesh);

        for (const sx of [-1, 1]) {
            const pip = makeMesh(`coin_flank_pip_${tag}_${sx > 0 ? 'l' : 'r'}`, studGeo, matCoin);
            pip.position.set(sx * 0.245 * S, 0, sz * (fieldHalfD + fieldPlateDepth * 0.5 + 0.005 * S));
            corePivot.add(pip);
        }
    }
    emblemGeo.dispose();
    gemGeo.dispose();
    studGeo.dispose();

    // Rear hallmark bar for back_34 visual richness
    const rearBar = makeMesh('coin_rear_hallmark_bar', makeRoundedBox(0.16 * S, 0.036 * S, 0.016 * S, 0.006 * S, 2, 2.4), matCoin);
    rearBar.position.set(0, -0.22 * S, -(fieldHalfD + fieldPlateDepth * 0.5 + 0.006 * S));
    corePivot.add(rearBar);

    // ---- 5. Orbiting Halo Ring & Energy Pips (Structure Knob) ----
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coinCenterY, 0], {
            role: 'vfx_spinner',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
        }));

        const orbitTiltGroup = makeGroup('coin_orbit_tilt');
        orbitTiltGroup.rotation.set(0.52, 0, 0.24);
        ringPivot.add(orbitTiltGroup);

        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.018 * S, lodSeg(10, 6), lodSeg(36, 20));
        const ringMesh = markNamedPart(makeMesh('coin_orbit_ring', ringGeo, matTrim));
        orbitTiltGroup.add(ringMesh);
        ringGeo.dispose();

        const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + 0.35;
            const orbPip = makeMesh(`coin_orbit_pip_${i}`, pipGeo, matGlow, false);
            orbPip.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            orbitTiltGroup.add(orbPip);
        }
        pipGeo.dispose();

        const claspGeo = makeRoundedBox(0.044 * S, 0.048 * S, 0.048 * S, 0.010 * S, 2, 2.4);
        for (let i = 0; i < 2; i++) {
            const ang = i * Math.PI + 1.1;
            const clasp = makeMesh(`coin_orbit_clasp_${i}`, claspGeo, matCoin);
            clasp.position.set(Math.cos(ang) * L.rOrbit, Math.sin(ang) * L.rOrbit, 0);
            clasp.rotation.z = ang;
            orbitTiltGroup.add(clasp);
        }
        claspGeo.dispose();
    }

    // ---- 6. Sockets & Colliders ----
    addSocket('label_anchor', animGroup, [0, L.coinCenterY + L.rCoin + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_coin_showcase_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}