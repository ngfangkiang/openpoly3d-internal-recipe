// Asset: five_point_star_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'five_point_star_icon',
    name: 'Five-Point Star Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon'],
    sceneTags: ['ui', 'icon', 'star', 'rating', 'favorite', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'royal_gold', options: ['royal_gold', 'saas_cobalt', 'candy_coral', 'mint_glass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extrudeDepth: { type: 'number', group: 'proportion', default: 0.20, min: 0.14, max: 0.28, step: 0.02 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        hasCornerCrests: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Gold Star', values: { colorway: 'royal_gold', accentColor: '', extrudeDepth: 0.20, hasOrbitRing: true, hasCornerCrests: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Slim Mint Minimal', values: { colorway: 'mint_glass', accentColor: '', extrudeDepth: 0.14, hasOrbitRing: false, hasCornerCrests: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Award Star', values: { colorway: 'royal_gold', accentColor: '#FF9E2C', extrudeDepth: 0.28, hasOrbitRing: true, hasCornerCrests: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Star', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', extrudeDepth: 0.22, hasOrbitRing: true, hasCornerCrests: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Crest Badge', values: { colorway: 'candy_coral', accentColor: '#FF3B6B', extrudeDepth: 0.24, hasOrbitRing: false, hasCornerCrests: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heart_favorite_icon', 'crown_premium_icon', 'shield_verified_icon', 'notification_bell_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['royal_gold', 'saas_cobalt', 'candy_coral', 'mint_glass'], 'royal_gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extrudeDepth = clamp(options.extrudeDepth, 0.14, 0.28, 0.20);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const hasCornerCrests = options.hasCornerCrests !== undefined ? Boolean(options.hasCornerCrests) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, extrudeDepth, hasOrbitRing, hasCornerCrests, nightMode, scale: S });

    const PALETTES = {
        royal_gold: { primary: '#F4C44E', trim: '#FFF4D2', metal: '#D4A24C', plinth: '#262328', glow: '#FF9E2C' },
        saas_cobalt: { primary: '#3A7AE8', trim: '#DCE8F8', metal: '#B8C4D0', plinth: '#232833', glow: '#00E5FF' },
        candy_coral: { primary: '#EE5D6C', trim: '#FFE8EC', metal: '#D4A24C', plinth: '#2B232B', glow: '#FF3B6B' },
        mint_glass: { primary: '#44B883', trim: '#E5F8F0', metal: '#B8C4D0', plinth: '#222D32', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.royal_gold;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.72 * S,
        plinthH: 0.16 * S,
        plinthD: 0.54 * S,
        deckH: 0.022 * S,
        rOuter: 0.44 * S,
        rInner: 0.20 * S,
        starD: extrudeDepth * S,
        starY: 0.59 * S,
        rRing: 0.52 * S,
        rCore: 0.072 * S,
        rLens: 0.128 * S
    });

    const makeStarPoints = (outerR, innerR) => {
        const pts = [];
        for (let i = 0; i < 10; i++) {
            const ang = Math.PI * 0.5 + (i * Math.PI) / 5;
            const r = i % 2 === 0 ? outerR : innerR;
            pts.push([Math.cos(ang) * r, Math.sin(ang) * r]);
        }
        return pts;
    };

    const matPrimary = makeMat('mat_star_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.30, metalness: 0.16, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
    });
    const matTrim = makeMat('mat_star_trim', 'cloth_accent', {
        color: pal.trim, roughness: 0.42, metalness: 0.08, hdrClearcoat: 0.45
    });
    const matMetal = makeMat('mat_star_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_star_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.85, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_star_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.10, metalness: 0.10,
        transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_star_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.royal_gold;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_star_primary) matByName.mat_star_primary.color.set(p.primary);
        if (matByName.mat_star_trim) matByName.mat_star_trim.color.set(p.trim);
        if (matByName.mat_star_metal) matByName.mat_star_metal.color.set(p.metal);
        if (matByName.mat_star_plinth) matByName.mat_star_plinth.color.set(p.plinth);
        if (matByName.mat_star_glow) {
            matByName.mat_star_glow.color.set(g);
            setDayEmissive(matByName.mat_star_glow, g, 0.35);
            setNightEmissive(matByName.mat_star_glow, g, 1.55);
        }
    });

    // --- 1. Plinth, Feet, Front Plaque & Rear Service Bay ---
    const plinth = markNamedPart(makeMesh(
        'star_plinth_base',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.038 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const plinthDeck = markNamedPart(makeMesh(
        'star_plinth_trim_deck',
        makeRoundedBox(L.plinthW - 0.06 * S, L.deckH, L.plinthD - 0.06 * S, 0.012 * S, 2, roleProfile.smoothness),
        matMetal
    ));
    plinthDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
    animGroup.add(plinthDeck);

    const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`star_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
            foot.position.set(sx * (L.plinthW * 0.39), 0.014 * S, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const plaqueHousing = markNamedPart(makeMesh(
        'star_plinth_plaque_bezel',
        makeRoundedBox(0.34 * S, 0.092 * S, 0.042 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_star_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#121620';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        const drawMiniStar = (cx, cy, ro, ri) => {
            ctx2d.beginPath();
            for (let k = 0; k < 10; k++) {
                const a = -Math.PI * 0.5 + (k * Math.PI) / 5;
                const rr = k % 2 === 0 ? ro : ri;
                const px = cx + Math.cos(a) * rr;
                const py = cy + Math.sin(a) * rr;
                if (k === 0) ctx2d.moveTo(px, py);
                else ctx2d.lineTo(px, py);
            }
            ctx2d.closePath();
            ctx2d.fill();
        };
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 5; i++) {
            drawMiniStar(64 + i * 44, h * 0.44, 16, 7);
        }
        ctx2d.fillStyle = '#F5F7FA';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'right';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('5.0 PRO', w - 34, h * 0.46, 175);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(46, h * 0.72, w - 92, 10);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('star_plinth_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.068 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPort = makeMesh(
        'star_plinth_rear_port',
        makeRecessedPanel(0.24 * S, 0.072 * S, 0.032 * S, 0.018 * S, 0.014 * S, 0.005 * S),
        matMetal
    );
    rearPort.rotation.y = Math.PI;
    rearPort.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.5 - 0.004 * S);
    animGroup.add(rearPort);

    // --- 2. Sculpted Pedestal Stem & Cradle Brackets ---
    const stemBotY = L.plinthH - 0.015 * S;
    const stemTopY = L.starY - L.rInner + 0.032 * S;
    const stemSpan = stemTopY - stemBotY;
    const stemGeo = makeLatheProfile([
        [0, 0],
        [0.095 * S, 0],
        [0.090 * S, stemSpan * 0.14],
        [0.058 * S, stemSpan * 0.34],
        [0.052 * S, stemSpan * 0.68],
        [0.078 * S, stemSpan * 0.90],
        [0.068 * S, stemSpan],
        [0, stemSpan]
    ], 18);
    const stem = markNamedPart(makeMesh('star_stem_column', stemGeo, matMetal));
    stem.position.set(0, stemBotY, 0);
    animGroup.add(stem);

    const collarGeo = makeRoundedBox(0.21 * S, 0.032 * S, 0.21 * S, 0.012 * S, 2, roleProfile.smoothness);
    const collarBot = makeMesh('star_stem_collar_bot', collarGeo, matTrim);
    collarBot.position.set(0, L.plinthH + L.deckH + 0.008 * S, 0);
    const collarTop = makeMesh('star_stem_collar_top', collarGeo, matTrim);
    collarTop.scale.set(0.82, 0.9, 0.82);
    collarTop.position.set(0, stemTopY - 0.044 * S, 0);
    animGroup.add(collarBot, collarTop);
    collarGeo.dispose();

    const cradleGeo = makeRoundedBox(0.038 * S, 0.13 * S, 0.088 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const bracket = makeMesh(`star_cradle_bracket_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matMetal);
        bracket.position.set(sx * 0.082 * S, stemTopY - 0.016 * S, 0);
        bracket.rotation.z = -sx * 0.52;
        animGroup.add(bracket);
    }
    cradleGeo.dispose();

    // --- 3. Hero Five-Point Star (3-Layer Sandwich) ---
    const outerStarGeo = makeBeveledExtrude(makeStarPoints(L.rOuter, L.rInner), L.starD, 0.030 * S, {
        axis: 'z', cornerRadius: 0.034 * S, cornerSegments: 4,
        bevelDepth: 0.030 * S, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.14
    });
    const starOuter = markNamedPart(makeMesh('star_body_outer', outerStarGeo, matPrimary));
    starOuter.position.set(0, L.starY, 0);
    animGroup.add(starOuter);

    const frontInlayGeo = makeBeveledExtrude(makeStarPoints(L.rOuter * 0.78, L.rInner * 0.80), 0.022 * S, 0.012 * S, {
        axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3,
        bevelDepth: 0.008 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.10
    });
    const starFrontInlay = markNamedPart(makeMesh('star_front_inlay', frontInlayGeo, matTrim));
    starFrontInlay.position.set(0, L.starY, L.starD * 0.5 + 0.024 * S);
    animGroup.add(starFrontInlay);

    const bezelRingGeo = makeLatheProfile([
        [0, 0],
        [L.rLens + 0.026 * S, 0],
        [L.rLens + 0.026 * S, 0.018 * S],
        [L.rLens + 0.006 * S, 0.028 * S],
        [L.rLens - 0.012 * S, 0.024 * S],
        [L.rLens - 0.012 * S, 0.008 * S],
        [0, 0.008 * S]
    ], 24);
    const frontMedallion = markNamedPart(makeMesh('star_front_medallion_ring', bezelRingGeo, matMetal));
    frontMedallion.rotation.x = Math.PI * 0.5;
    frontMedallion.position.set(0, L.starY, L.starD * 0.5 + 0.032 * S);
    animGroup.add(frontMedallion);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.starY, L.starD * 0.5 + 0.056 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.85 }
    }));
    const coreGem = makeMesh('star_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    corePivot.add(coreGem);

    const lensGeo = new THREE.SphereGeometry(L.rLens, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.48);
    const frontLens = makeMesh('star_front_glass_lens', lensGeo, matGlass, false);
    frontLens.rotation.x = Math.PI * 0.5;
    frontLens.scale.set(1, 0.44, 1);
    frontLens.position.set(0, L.starY, L.starD * 0.5 + 0.044 * S);
    animGroup.add(frontLens);

    // --- 4. Rear 3/4 Engineered Detail (Anti-Pancake) ---
    const rearPlateGeo = makeBeveledExtrude(makeStarPoints(L.rOuter * 0.72, L.rInner * 0.76), 0.020 * S, 0.010 * S, {
        axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3,
        bevelDepth: 0.007 * S, bevelSegments: 2, smoothBevel: true
    });
    const starRearPlate = markNamedPart(makeMesh('star_rear_plate', rearPlateGeo, matPlinth));
    starRearPlate.position.set(0, L.starY, -(L.starD * 0.5 + 0.024 * S));
    animGroup.add(starRearPlate);

    const rearDiscGeo = makeLatheProfile([
        [0, 0],
        [0.125 * S, 0],
        [0.125 * S, 0.014 * S],
        [0.112 * S, 0.024 * S],
        [0, 0.024 * S]
    ], 24);
    const rearMedallion = markNamedPart(makeMesh('star_rear_medallion_disc', rearDiscGeo, matMetal));
    rearMedallion.rotation.x = -Math.PI * 0.5;
    rearMedallion.position.set(0, L.starY, -(L.starD * 0.5 + 0.032 * S));
    animGroup.add(rearMedallion);

    const matRearBadge = makeCanvasDecal('mat_star_rear_badge_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141923';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E5ECF4';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('V1.0', w * 0.5, h * 0.44, w * 0.65);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 24px sans-serif';
        ctx2d.fillText('UI-STAR', w * 0.5, h * 0.64, w * 0.65);
    }, {
        size: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true
    });
    mountSurfaceDecal('star_rear_badge_face', rearMedallion, matRearBadge, [0.19 * S, 0.19 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.018 * S, 6);
    for (let i = 0; i < 5; i++) {
        const ang = Math.PI * 0.5 + ((i * 2 + 1) * Math.PI) / 5;
        const rBolt = L.rInner * 0.66;
        const bolt = makeMesh(`star_rear_bolt_${i}`, boltGeo, matMetal);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(Math.cos(ang) * rBolt, L.starY + Math.sin(ang) * rBolt, -(L.starD * 0.5 + 0.036 * S));
        animGroup.add(bolt);
    }
    boltGeo.dispose();

    // --- 5. Optional Corner Crests & Valley Hardware ---
    if (hasCornerCrests) {
        const valleyPinGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
        const tipCapGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
        for (let i = 0; i < 5; i++) {
            const angValley = Math.PI * 0.5 + ((i * 2 + 1) * Math.PI) / 5;
            const rPin = L.rInner + 0.008 * S;
            const pin = makeMesh(`star_valley_pin_${i}`, valleyPinGeo, matMetal);
            pin.position.set(Math.cos(angValley) * rPin, L.starY + Math.sin(angValley) * rPin, 0);
            animGroup.add(pin);

            const angTip = Math.PI * 0.5 + (i * 2 * Math.PI) / 5;
            const rTip = L.rOuter * 0.68;
            const cap = makeMesh(`star_tip_cap_${i}`, tipCapGeo, matMetal);
            cap.scale.set(1, 1, 0.55);
            cap.position.set(Math.cos(angTip) * rTip, L.starY + Math.sin(angTip) * rTip, L.starD * 0.5 + 0.040 * S);
            animGroup.add(cap);
        }
        valleyPinGeo.dispose();
        tipCapGeo.dispose();
    }

    // --- 6. Optional Orbital Ring & Orbiting Sparks ---
    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.starY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
        }));
        const ringTiltGroup = makeGroup('star_orbit_tilt');
        ringTiltGroup.rotation.set(0.44, 0, 0.24);
        ringPivot.add(ringTiltGroup);

        const ringGeo = new THREE.TorusGeometry(L.rRing, 0.018 * S, 10, 36);
        const ringMesh = markNamedPart(makeMesh('star_orbit_ring', ringGeo, matMetal));
        ringTiltGroup.add(ringMesh);
        ringGeo.dispose();

        const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
        for (let i = 0; i < 3; i++) {
            const ang = (i * 2 * Math.PI) / 3 + 0.35;
            const spark = makeMesh(`star_orbit_spark_${i}`, sparkGeo, matGlow, false);
            spark.position.set(Math.cos(ang) * L.rRing, Math.sin(ang) * L.rRing, 0);
            ringTiltGroup.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.starY + L.rOuter + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_star_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}