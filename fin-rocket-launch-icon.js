// Asset: fin_rocket_launch_icon | Pack: fintech_business | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fin_rocket_launch_icon',
    name: 'Fintech Rocket Launch Icon',
    pack: 'fintech_business',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'fintech_growth'],
    sceneTags: ['fintech', 'rocket', 'launch', 'icon', 'ipo', 'startup', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'fintech_cobalt', options: ['fintech_cobalt', 'ipo_emerald', 'venture_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        rocketStretch: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Fintech Cobalt Launch', values: { colorway: 'fintech_cobalt', accentColor: '', rocketStretch: 1.0, finCount: 3, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Seed Launch', values: { colorway: 'ipo_emerald', accentColor: '', rocketStretch: 0.85, finCount: 3, hasOrbitRing: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand IPO Liftoff', values: { colorway: 'venture_gold', accentColor: '', rocketStretch: 1.2, finCount: 4, hasOrbitRing: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Telemetry Blast', values: { colorway: 'fintech_cobalt', accentColor: '#00E5FF', rocketStretch: 1.05, finCount: 4, hasOrbitRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quad-Fin Clean Emerald', values: { colorway: 'ipo_emerald', accentColor: '#FF9E2C', rocketStretch: 0.95, finCount: 4, hasOrbitRing: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['fin_growth_chart_icon', 'fin_vault_shield_icon', 'fin_gold_coin_stack', 'fin_payment_card_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['fintech_cobalt', 'ipo_emerald', 'venture_gold'], 'fintech_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rocketStretch = clamp(options.rocketStretch, 0.85, 1.2, 1.0);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, rocketStretch, finCount, hasOrbitRing, nightMode, scale: S });

    const PALETTES = {
        fintech_cobalt: { hull: '#EEF4FA', metal: '#2F6FD6', steel: '#B8C4D0', brass: '#D4A24C', plinth: '#232833', glow: '#00E5FF' },
        ipo_emerald: { hull: '#EFF7F3', metal: '#2E9E68', steel: '#BAC7C3', brass: '#E0AC48', plinth: '#222D2A', glow: '#39FF9C' },
        venture_gold: { hull: '#F7F1E8', metal: '#C93B4B', steel: '#C2C8D1', brass: '#E2AE46', plinth: '#2A2322', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.fintech_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const plinthH = 0.14 * S;
    const deckH = 0.034 * S;
    const deckTopY = plinthH + deckH;
    const plumeH = 0.19 * S;
    const nozzleH = 0.085 * S;
    const rocketBaseY = deckTopY + plumeH;
    const rocketH = 0.72 * S * rocketStretch;
    const rocketMidY = rocketBaseY + rocketH * 0.48;
    const rocketTopY = rocketBaseY + rocketH;

    const L = strictLayout({
        S,
        plinthW: 0.76 * S,
        plinthH,
        plinthD: 0.62 * S,
        deckW: 0.64 * S,
        deckH,
        deckD: 0.50 * S,
        deckTopY,
        plumeH,
        nozzleH,
        rocketBaseY,
        rocketH,
        rocketMidY,
        rocketTopY,
        rFuselage: 0.165 * S,
        rNozzleTop: 0.095 * S,
        rNozzleBot: 0.125 * S,
        rPorthole: 0.088 * S,
        rOrbit: 0.41 * S,
        finCount
    });

    const matHull = makeMat('mat_fin_hull', 'primary_surface', {
        color: pal.hull, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.65
    });
    const matMetal = makeMat('mat_fin_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_fin_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_fin_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPlinth = makeMat('mat_fin_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_fin_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
    });
    const matGlow = makeMat('mat_fin_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.48 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.48,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.fintech_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_fin_hull) matByName.mat_fin_hull.color.set(p.hull);
        if (matByName.mat_fin_metal) matByName.mat_fin_metal.color.set(p.metal);
        if (matByName.mat_fin_steel) matByName.mat_fin_steel.color.set(p.steel);
        if (matByName.mat_fin_brass) matByName.mat_fin_brass.color.set(p.brass);
        if (matByName.mat_fin_plinth) matByName.mat_fin_plinth.color.set(p.plinth);
        if (matByName.mat_fin_glow) {
            matByName.mat_fin_glow.color.set(g);
            setDayEmissive(matByName.mat_fin_glow, g, 0.38);
            setNightEmissive(matByName.mat_fin_glow, g, 1.48);
        }
    });

    const plinth = markNamedPart(makeMesh(
        'launch_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6),
        matPlinth
    ));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`launch_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSteel);
            foot.position.set(sx * (L.plinthW * 0.40), 0.013 * S, sz * (L.plinthD * 0.38));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const padDeck = markNamedPart(makeMesh(
        'launch_pad_deck',
        makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.016 * S, 2, 2.55),
        matSteel
    ));
    padDeck.position.set(0, L.plinthH + L.deckH * 0.5 - 0.004 * S, 0);
    animGroup.add(padDeck);

    const blastBay = makeMesh(
        'launch_blast_bay',
        makeRecessedPanel(0.30 * S, 0.026 * S, 0.30 * S, 0.032 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }),
        matPlinth
    );
    blastBay.position.set(0, L.deckTopY + 0.004 * S, 0);
    animGroup.add(blastBay);

    const plaqueHousing = markNamedPart(makeMesh(
        'launch_plaque_bezel',
        makeRoundedBox(0.36 * S, 0.092 * S, 0.040 * S, 0.012 * S, 2, 2.6),
        matMetal
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_fin_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F1520';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 7;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(46, h * 0.5, 16, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'left';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IPO +240%', 82, h * 0.52, 250);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.moveTo(356, h * 0.72);
        ctx2d.lineTo(392, h * 0.58);
        ctx2d.lineTo(426, h * 0.62);
        ctx2d.lineTo(474, h * 0.28);
        ctx2d.stroke();
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });
    mountSurfaceDecal('launch_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.066 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearVent = makeMesh(
        'launch_rear_vent',
        makeRecessedPanel(0.38 * S, 0.072 * S, 0.032 * S, 0.018 * S, 0.018 * S, 0.005 * S),
        matSteel
    );
    rearVent.rotation.y = Math.PI;
    rearVent.position.set(0, L.plinthH * 0.52, -L.plinthD * 0.5 + 0.012 * S);
    animGroup.add(rearVent);

    const barHeights = [0.095 * S, 0.155 * S, 0.225 * S];
    for (let i = 0; i < barHeights.length; i++) {
        const bh = barHeights[i];
        const bx = -L.deckW * 0.37;
        const bz = (0.11 - i * 0.11) * S;
        const bar = markNamedPart(makeMesh(
            `growth_bar_${i + 1}`,
            makeRoundedBox(0.064 * S, bh, 0.064 * S, 0.012 * S, 2, 2.55),
            i === 2 ? matMetal : matBrass
        ));
        bar.position.set(bx, L.deckTopY + bh * 0.5 - 0.010 * S, bz);
        animGroup.add(bar);

        const cap = makeMesh(
            `growth_bar_cap_${i + 1}`,
            makeRoundedBox(0.054 * S, 0.016 * S, 0.054 * S, 0.006 * S, 2, 2.5),
            i === 2 ? matGlow : matSteel
        );
        cap.position.set(bx, L.deckTopY + bh - 0.006 * S, bz);
        animGroup.add(cap);
    }

    const gantryX = L.deckW * 0.36;
    const gantryZ = -L.deckD * 0.26;
    const gantryH = 0.29 * S;
    const gantryMast = markNamedPart(makeMesh(
        'launch_gantry_mast',
        makeRoundedBox(0.052 * S, gantryH, 0.052 * S, 0.010 * S, 2, 2.45),
        matSteel
    ));
    gantryMast.position.set(gantryX, L.deckTopY + gantryH * 0.5 - 0.012 * S, gantryZ);
    animGroup.add(gantryMast);

    const gantryCap = makeMesh(
        'launch_gantry_beacon',
        makeRoundedBox(0.044 * S, 0.026 * S, 0.044 * S, 0.008 * S, 2, 2.5),
        matBrass
    );
    gantryCap.position.set(gantryX, L.deckTopY + gantryH - 0.004 * S, gantryZ);
    animGroup.add(gantryCap);

    makeStrutBetween(
        'launch_gantry_arm',
        [gantryX, L.deckTopY + gantryH * 0.78, gantryZ],
        [L.rFuselage * 0.52, L.rocketBaseY + L.rocketH * 0.14, -L.rFuselage * 0.38],
        [0.014 * S, 0.011 * S],
        matSteel,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );

    const plumeProfile = [
        [0, 0],
        [0.095 * S, 0.012 * S],
        [0.105 * S, L.plumeH * 0.28],
        [0.072 * S, L.plumeH * 0.68],
        [0.088 * S, L.plumeH + 0.025 * S],
        [0, L.plumeH + 0.028 * S]
    ];
    const plumeCore = markNamedPart(makeMesh(
        'launch_plume_core',
        makeLatheProfile(plumeProfile, 16),
        matGlow,
        false
    ));
    plumeCore.position.set(0, L.deckTopY - 0.008 * S, 0);
    animGroup.add(plumeCore);

    const puffAngles = [0.35, 1.95, 3.55, 5.10];
    for (let i = 0; i < puffAngles.length; i++) {
        const ang = puffAngles[i];
        const rPuff = (0.062 + (i % 2) * 0.014) * S;
        const puff = makeMesh(
            `launch_smoke_puff_${i + 1}`,
            makeSmoothBlob(rPuff, { wSeg: 12, hSeg: 10, amp: 0.12, freq: 2.4, scaleY: 0.78, seed: 31 + i * 17 }),
            matHull
        );
        puff.position.set(
            Math.cos(ang) * 0.105 * S,
            L.deckTopY + rPuff * 0.52,
            Math.sin(ang) * 0.105 * S
        );
        animGroup.add(puff);
    }

    const nozzleProfile = [
        [0, 0],
        [L.rNozzleBot, 0],
        [L.rNozzleBot * 0.94, L.nozzleH * 0.35],
        [L.rNozzleTop, L.nozzleH],
        [0, L.nozzleH]
    ];
    const nozzleBell = markNamedPart(makeMesh(
        'rocket_nozzle_bell',
        makeLatheProfile(nozzleProfile, 20),
        matPlinth
    ));
    nozzleBell.position.set(0, L.rocketBaseY - L.nozzleH * 0.55, 0);
    animGroup.add(nozzleBell);

    const corePivot = markNamedPart(mountPivotAtLocal(
        'core_pivot',
        animGroup,
        [0, L.deckTopY + L.plumeH * 0.45, 0],
        {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 20, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.9 }
        }
    ));
    corePivot.add(makeMesh(
        'rocket_thrust_crystal',
        bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0))),
        matGlow,
        false
    ));

    const fuselageProfile = [
        [0, 0],
        [L.rNozzleTop * 1.08, 0.01 * S],
        [L.rFuselage * 0.86, L.rocketH * 0.16],
        [L.rFuselage, L.rocketH * 0.42],
        [L.rFuselage * 0.92, L.rocketH * 0.64],
        [L.rFuselage * 0.68, L.rocketH * 0.78],
        [0, L.rocketH * 0.80]
    ];
    const fuselage = markNamedPart(makeMesh(
        'rocket_fuselage',
        makeLatheProfile(fuselageProfile, 24),
        matHull
    ));
    fuselage.position.set(0, L.rocketBaseY, 0);
    animGroup.add(fuselage);

    const noseProfile = [
        [0, L.rocketH * 0.72],
        [L.rFuselage * 0.76, L.rocketH * 0.72],
        [L.rFuselage * 0.64, L.rocketH * 0.81],
        [L.rFuselage * 0.36, L.rocketH * 0.92],
        [0.018 * S, L.rocketH * 0.99],
        [0, L.rocketH]
    ];
    const noseCone = markNamedPart(makeMesh(
        'rocket_nose_cone',
        makeLatheProfile(noseProfile, 24),
        matMetal
    ));
    noseCone.position.set(0, L.rocketBaseY, 0);
    animGroup.add(noseCone);

    const collarGeo = new THREE.TorusGeometry(L.rFuselage * 0.755, 0.014 * S, 10, 24);
    const noseCollar = makeMesh('rocket_nose_collar', collarGeo, matBrass);
    noseCollar.rotation.x = Math.PI * 0.5;
    noseCollar.position.set(0, L.rocketBaseY + L.rocketH * 0.725, 0);
    animGroup.add(noseCollar);
    collarGeo.dispose();

    const skirtGeo = new THREE.TorusGeometry(L.rNozzleTop * 1.12, 0.015 * S, 10, 24);
    const skirtRing = makeMesh('rocket_skirt_ring', skirtGeo, matSteel);
    skirtRing.rotation.x = Math.PI * 0.5;
    skirtRing.position.set(0, L.rocketBaseY + 0.018 * S, 0);
    animGroup.add(skirtRing);
    skirtGeo.dispose();

    const finPoints = [
        [-0.03 * S, 0.0],
        [0.145 * S, -0.055 * S],
        [0.165 * S, 0.015 * S],
        [0.095 * S, 0.165 * S],
        [-0.02 * S, 0.245 * S]
    ];
    const finGeo = makeBeveledExtrude(finPoints, 0.034 * S, 0.008 * S, {
        axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2
    });
    const bracketGeo = makeRoundedBox(0.044 * S, 0.12 * S, 0.046 * S, 0.008 * S, 2, 2.5);
    const finStartAngle = finCount === 3 ? Math.PI / 3 : Math.PI / 4;
    for (let i = 0; i < finCount; i++) {
        const ang = finStartAngle + (i * Math.PI * 2) / finCount;
        const finGroup = makeGroup(`rocket_fin_mount_${i + 1}`);
        finGroup.position.set(0, L.rocketBaseY + 0.025 * S, 0);
        finGroup.rotation.y = ang;

        const finMesh = markNamedPart(makeMesh(`rocket_fin_${i + 1}`, finGeo, matMetal));
        finMesh.position.set(0, 0, L.rFuselage * 0.78);
        finGroup.add(finMesh);

        const bracket = makeMesh(`rocket_fin_bracket_${i + 1}`, bracketGeo, matBrass);
        bracket.position.set(0, 0.11 * S, L.rFuselage * 0.86);
        finGroup.add(bracket);
        animGroup.add(finGroup);
    }
    finGeo.dispose();
    bracketGeo.dispose();

    const portholeY = L.rocketBaseY + L.rocketH * 0.48;
    const portholeZ = L.rFuselage * 0.96;

    const bezelGeo = new THREE.TorusGeometry(L.rPorthole, 0.020 * S, 10, 24);
    const portholeBezel = markNamedPart(makeMesh('rocket_porthole_bezel', bezelGeo, matSteel));
    portholeBezel.position.set(0, portholeY, portholeZ);
    animGroup.add(portholeBezel);
    bezelGeo.dispose();

    const backGeo = new THREE.CylinderGeometry(L.rPorthole * 0.94, L.rPorthole * 0.94, 0.022 * S, 20);
    backGeo.rotateX(Math.PI * 0.5);
    const portholeBack = makeMesh('rocket_porthole_back', backGeo, matPlinth);
    portholeBack.position.set(0, portholeY, portholeZ - 0.006 * S);
    animGroup.add(portholeBack);
    backGeo.dispose();

    const matDial = makeCanvasDecal('mat_fin_porthole_dial', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0D1726';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FFD166';
        ctx2d.lineWidth = 16;
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.28, h * 0.66);
        ctx2d.lineTo(w * 0.46, h * 0.50);
        ctx2d.lineTo(w * 0.56, h * 0.58);
        ctx2d.lineTo(w * 0.74, h * 0.30);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFD166';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.78, h * 0.24);
        ctx2d.lineTo(w * 0.62, h * 0.29);
        ctx2d.lineTo(w * 0.75, h * 0.42);
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
        nightUseAccent: true
    });
    mountSurfaceDecal('rocket_porthole_dial', portholeBack, matDial, [L.rPorthole * 1.64, L.rPorthole * 1.64], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lensGeo = new THREE.SphereGeometry(L.rPorthole * 0.90, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
    lensGeo.rotateX(Math.PI * 0.5);
    lensGeo.scale(1, 1, 0.38);
    const portholeGlass = makeMesh('rocket_porthole_glass', lensGeo, matGlass, false);
    portholeGlass.position.set(0, portholeY, portholeZ + 0.008 * S);
    animGroup.add(portholeGlass);
    lensGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI * 2) / 6 + Math.PI / 6;
        const rivet = makeMesh(`rocket_porthole_rivet_${i + 1}`, rivetGeo, matBrass);
        rivet.position.set(
            Math.cos(ang) * (L.rPorthole + 0.002 * S),
            portholeY + Math.sin(ang) * (L.rPorthole + 0.002 * S),
            portholeZ + 0.015 * S
        );
        animGroup.add(rivet);
    }
    rivetGeo.dispose();

    const rearHatch = makeMesh(
        'rocket_rear_hatch',
        makeRecessedPanel(0.12 * S, 0.16 * S, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S),
        matSteel
    );
    rearHatch.rotation.y = Math.PI;
    rearHatch.position.set(0, portholeY - 0.02 * S, -L.rFuselage * 0.94);
    animGroup.add(rearHatch);

    const rcsGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.048 * S, 0.010 * S, 2, 2.5);
    for (const sx of [-1, 1]) {
        const rcs = makeMesh(`rocket_rcs_pod_${sx > 0 ? 'l' : 'r'}`, rcsGeo, matSteel);
        rcs.position.set(sx * L.rFuselage * 0.68, L.rocketBaseY + L.rocketH * 0.62, -L.rFuselage * 0.56);
        animGroup.add(rcs);
    }
    rcsGeo.dispose();

    if (hasOrbitRing) {
        const ringPivot = markNamedPart(mountPivotAtLocal(
            'ring_1_pivot',
            animGroup,
            [0, L.rocketMidY + 0.04 * S, 0],
            {
                role: 'vfx_spinner',
                order: 'XYZ',
                axes: ['y'],
                idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
            }
        ));
        const ringTilt = makeGroup('rocket_orbit_tilt');
        ringTilt.rotation.set(0.36, 0, -0.26);
        ringPivot.add(ringTilt);

        const orbitGeo = new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 10, 32);
        orbitGeo.rotateX(Math.PI * 0.5);
        const orbitMesh = markNamedPart(makeMesh('rocket_orbit_ring', orbitGeo, matMetal));
        ringTilt.add(orbitMesh);
        orbitGeo.dispose();

        const coinProfile = [
            [0, -0.014 * S],
            [0.052 * S, -0.014 * S],
            [0.058 * S, -0.008 * S],
            [0.058 * S, 0.008 * S],
            [0.052 * S, 0.014 * S],
            [0, 0.014 * S]
        ];
        const coinGeo = makeLatheProfile(coinProfile, 18);
        coinGeo.rotateX(Math.PI * 0.5);
        const coinAngles = [0.55, Math.PI + 0.55];
        for (let i = 0; i < coinAngles.length; i++) {
            const ang = coinAngles[i];
            const coin = markNamedPart(makeMesh(`rocket_orbit_coin_${i + 1}`, coinGeo, matBrass));
            coin.position.set(Math.cos(ang) * L.rOrbit, 0, Math.sin(ang) * L.rOrbit);
            coin.rotation.y = -ang + Math.PI * 0.5;
            ringTilt.add(coin);
        }
        coinGeo.dispose();

        const spark = makeMesh(
            'rocket_orbit_spark',
            bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0))),
            matGlow,
            false
        );
        spark.position.set(Math.cos(-1.05) * L.rOrbit, 0, Math.sin(-1.05) * L.rOrbit);
        ringTilt.add(spark);
    }

    addSocket('label_anchor', animGroup, [0, L.rocketTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_rocket_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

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