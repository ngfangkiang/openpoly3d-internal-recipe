// Asset: colossal_bone_serpent_horn | Pack: viking_nordic | OpenPoly3D V1.0 Recipe
// Blueprint: Monumental Nordic bone serpent war horn on stepped basalt plinth with timber-iron cradle, fang-crowned bell, forged bands, runestone plaque, and optional braziers & war banner.
export const meta = {
    id: 'colossal_bone_serpent_horn',
    name: 'Colossal Bone Serpent Horn',
    pack: 'viking_nordic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['landmark_monument', 'war_horn_beacon', 'night_braziers', 'equippable_sockets'],
    sceneTags: ['viking', 'nordic', 'serpent', 'bone', 'horn', 'monument', 'landmark', 'structure'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bleached_ivory', options: ['bleached_ivory', 'ashen_obsidian', 'frost_fjord'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornSweep: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        bandCount: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasBraziersAndBanner: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Jormungandr Ivory Horn', values: { colorway: 'bleached_ivory', accentColor: '', hornSweep: 1.0, bandCount: 5, hasBraziersAndBanner: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Outpost Signal Horn', values: { colorway: 'bleached_ivory', accentColor: '', hornSweep: 0.85, bandCount: 3, hasBraziersAndBanner: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Colossal Ashen Warhorn', values: { colorway: 'ashen_obsidian', accentColor: '', hornSweep: 1.15, bandCount: 7, hasBraziersAndBanner: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Frost Fjord Night Watch', values: { colorway: 'frost_fjord', accentColor: '#00E5FF', hornSweep: 1.05, bandCount: 5, hasBraziersAndBanner: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Bare Forged Relic', values: { colorway: 'ashen_obsidian', accentColor: '#FF9E2C', hornSweep: 1.1, bandCount: 6, hasBraziersAndBanner: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['viking_longhouse_hall', 'nordic_runestone_altar', 'serpent_prow_longship', 'iron_brazier_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeSubdividedSheet, makeSmoothBlob,
        makeFaceted, makeStrutBetween, placeOnPlinth, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bleached_ivory', 'ashen_obsidian', 'frost_fjord'], 'bleached_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornSweep = clamp(options.hornSweep, 0.85, 1.15, 1.0);
    const bandCount = clampInt(options.bandCount, 3, 7, 5);
    const hasBraziersAndBanner = options.hasBraziersAndBanner !== undefined ? Boolean(options.hasBraziersAndBanner) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, hornSweep, bandCount, hasBraziersAndBanner, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        bleached_ivory: { bone: '#E9DFC8', boneTip: '#C9B996', stone: '#5B626E', timber: '#6B4628', iron: '#383E48', brass: '#D4A24C', banner: '#9E2E3A', moss: '#4E7D44', glow: '#FF9E2C' },
        ashen_obsidian: { bone: '#C4BBB0', boneTip: '#8E8376', stone: '#363B44', timber: '#4C3322', iron: '#2A2F38', brass: '#C28A3E', banner: '#7C262E', moss: '#5A6848', glow: '#FF6B2B' },
        frost_fjord: { bone: '#DCE3EA', boneTip: '#9BA9B8', stone: '#505E70', timber: '#57463A', iron: '#34404E', brass: '#B6C6D6', banner: '#28578A', moss: '#DCE8F2', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.bleached_ivory;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 6.4 * S,
        plinthH: 0.44 * S,
        plinthD: 5.8 * S,
        tier2W: 5.2 * S,
        tier2H: 0.64 * S,
        tier2D: 4.6 * S,
        deckY: 1.06 * S,
        hornReach: 3.85 * S * hornSweep,
        rMouth: 0.14 * S,
        rBell: 1.02 * S,
        poleH: 4.6 * S * hornSweep
    });

    const matBone = makeMat('mat_horn_bone', 'primary_surface', {
        color: pal.bone, roughness: 0.56, metalness: 0.04,
        microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
    });
    const matBoneTip = makeMat('mat_horn_bone_tip', 'secondary_trim', {
        color: pal.boneTip, roughness: 0.52, metalness: 0.04, microKind: 'horn_bone'
    });
    const matThroat = makeMat('mat_horn_throat', 'secondary_trim', {
        color: '#1A1D24', roughness: 0.92, metalness: 0.02
    });
    const matStone = makeMat('mat_horn_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matTimber = makeMat('mat_horn_timber', 'wood_natural', {
        color: pal.timber, roughness: 0.74, metalness: 0.03
    });
    const matIron = makeMat('mat_horn_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_horn_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matBanner = makeMat('mat_horn_banner', 'cloth_accent', {
        color: pal.banner, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matMoss = makeMat('mat_horn_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.02
    });
    const matGlow = makeMat('mat_horn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bleached_ivory;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_horn_bone) matByName.mat_horn_bone.color.set(p.bone);
        if (matByName.mat_horn_bone_tip) matByName.mat_horn_bone_tip.color.set(p.boneTip);
        if (matByName.mat_horn_stone) matByName.mat_horn_stone.color.set(p.stone);
        if (matByName.mat_horn_timber) matByName.mat_horn_timber.color.set(p.timber);
        if (matByName.mat_horn_iron) matByName.mat_horn_iron.color.set(p.iron);
        if (matByName.mat_horn_brass) matByName.mat_horn_brass.color.set(p.brass);
        if (matByName.mat_horn_banner) matByName.mat_horn_banner.color.set(p.banner);
        if (matByName.mat_horn_moss) matByName.mat_horn_moss.color.set(p.moss);
        if (matByName.mat_horn_glow) {
            matByName.mat_horn_glow.color.set(g);
            setDayEmissive(matByName.mat_horn_glow, g, 0.32);
            setNightEmissive(matByName.mat_horn_glow, g, 1.6);
        }
    });

    // 1. Stepped Nordic Basalt Plinth & Approach Stairs
    const plinthBase = markNamedPart(makeMesh(
        'serpent_horn_plinth_base',
        bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.14 * S, 2, 2.45)),
        matStone
    ));
    plinthBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinthBase);

    const tier2 = markNamedPart(makeMesh(
        'serpent_horn_plinth_tier2',
        bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.12 * S, 2, 2.5, 0.94)),
        matStone
    ));
    tier2.position.set(0, L.plinthH + L.tier2H * 0.5 - 0.02 * S, 0);
    animGroup.add(tier2);

    const stepSpecs = [
        [2.30 * S, 0.28 * S, 0.52 * S, 0.14 * S, L.plinthD * 0.5 + 0.18 * S],
        [2.04 * S, 0.32 * S, 0.54 * S, 0.44 * S, L.tier2D * 0.5 + 0.36 * S],
        [1.78 * S, 0.30 * S, 0.46 * S, 0.76 * S, L.tier2D * 0.5 + 0.14 * S]
    ];
    for (const [idx, [sw, sh, sd, sy, sz]] of stepSpecs.entries()) {
        const st = makeMesh(`plinth_approach_step_${idx + 1}`, makeRoundedBox(sw, sh, sd, 0.04 * S, 1, 2.5), matStone);
        st.position.set(0, sy, sz);
        animGroup.add(st);
    }

    const runePanel = markNamedPart(makeMesh(
        'plinth_front_runestone',
        makeRecessedPanel(1.52 * S, 0.48 * S, 0.18 * S, 0.10 * S, 0.09 * S, 0.02 * S),
        matStone
    ));
    runePanel.position.set(0, L.plinthH + L.tier2H * 0.56, L.tier2D * 0.5 + 0.04 * S);
    animGroup.add(runePanel);

    const matRunePlaque = makeCanvasDecal('mat_nordic_rune_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#242933';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 8;
        const cx = w * 0.5, cy = h * 0.5;
        for (const dx of [-150, -75, 0, 75, 150]) {
            ctx2d.beginPath();
            ctx2d.moveTo(cx + dx, cy - 42);
            ctx2d.lineTo(cx + dx, cy + 42);
            ctx2d.moveTo(cx + dx, cy - 26);
            ctx2d.lineTo(cx + dx + 22, cy - 4);
            ctx2d.lineTo(cx + dx, cy + 16);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = 'bold 24px serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('JORMUNGANDR', cx, h - 24, w - 64);
    }, {
        width: 512, height: 192, roughness: 0.36, metalness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35
    });
    mountSurfaceDecal('plinth_rune_plaque_decal', runePanel, matRunePlaque, [1.26 * S, 0.32 * S], {
        face: '+z', insideRecess: true, surfaceOffset: 0.01 * S, parent: animGroup
    });

    // 2. Colossal Curved Bone Serpent Horn (Hero Silhouette)
    const hornPts = [
        [-1.62 * S, L.deckY + 0.92 * S, -1.32 * S],
        [-1.38 * S, L.deckY + 0.72 * S, -0.78 * S],
        [-0.86 * S, L.deckY + 0.74 * S, -0.24 * S],
        [-0.22 * S, L.deckY + 1.02 * S, 0.08 * S],
        [0.44 * S, L.deckY + 1.56 * S * hornSweep, 0.14 * S],
        [0.86 * S, L.deckY + 2.30 * S * hornSweep, -0.02 * S],
        [0.72 * S, L.deckY + 3.06 * S * hornSweep, 0.32 * S],
        [0.34 * S, L.deckY + 3.56 * S * hornSweep, 0.88 * S],
        [0.06 * S, L.deckY + L.hornReach, 1.48 * S]
    ];
    const hornRadii = [
        L.rMouth,
        0.19 * S,
        0.27 * S,
        0.36 * S,
        0.47 * S,
        0.58 * S,
        0.72 * S,
        0.86 * S,
        L.rBell
    ];
    const hornCurve = new THREE.CatmullRomCurve3(hornPts.map(p => new THREE.Vector3(p[0], p[1], p[2])));
    const evalHornR = (u) => {
        const f = clamp(u, 0, 1, 0) * (hornRadii.length - 1);
        const i0 = Math.floor(f);
        const i1 = Math.min(hornRadii.length - 1, i0 + 1);
        const t = f - i0;
        return hornRadii[i0] * (1 - t) + hornRadii[i1] * t;
    };

    const hornMesh = markNamedPart(makeMesh(
        'colossal_serpent_horn_body',
        makeTaperedTube(hornPts, hornRadii, 36, 16, { profile: 'round', capEnds: true }),
        matBone
    ));
    animGroup.add(hornMesh);

    const UP = new THREE.Vector3(0, 1, 0);
    const bellPos = hornCurve.getPoint(1.0);
    const bellTan = hornCurve.getTangent(1.0).normalize();
    const refUp = Math.abs(bellTan.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
    const bellRight = new THREE.Vector3().crossVectors(refUp, bellTan).normalize();
    const bellUp = new THREE.Vector3().crossVectors(bellTan, bellRight).normalize();

    // Sculpted Flared Bell Rim Collar & Hollow Acoustic Throat
    const bellCollarGeo = makeLatheProfile([
        [L.rBell * 0.92, -0.22 * S],
        [L.rBell * 1.06, -0.02 * S],
        [L.rBell * 1.18, 0.20 * S],
        [L.rBell * 1.14, 0.34 * S],
        [L.rBell * 0.98, 0.30 * S],
        [L.rBell * 0.82, 0.06 * S],
        [L.rBell * 0.72, -0.18 * S],
        [L.rBell * 0.92, -0.22 * S]
    ], 20, null, 36);
    const bellCollar = markNamedPart(makeMesh('serpent_horn_bell_collar', bellCollarGeo, matBrass));
    bellCollar.position.copy(bellPos);
    bellCollar.quaternion.setFromUnitVectors(UP, bellTan);
    animGroup.add(bellCollar);
    bellCollarGeo.dispose();

    const throatGeo = makeLatheProfile([
        [0, -0.12 * S],
        [L.rBell * 0.62, 0.04 * S],
        [L.rBell * 0.88, 0.24 * S],
        [L.rBell * 0.96, 0.29 * S],
        [0, 0.04 * S]
    ], 18);
    const throatMesh = makeMesh('serpent_horn_acoustic_throat', throatGeo, matThroat, false);
    throatMesh.position.copy(bellPos).addScaledVector(bellTan, 0.02 * S);
    throatMesh.quaternion.setFromUnitVectors(UP, bellTan);
    animGroup.add(throatMesh);
    throatGeo.dispose();

    // 6 Curved Serpent Fangs Crowning the Bell Rim
    for (let fi = 0; fi < 6; fi++) {
        const ang = (fi / 6) * Math.PI * 2 + Math.PI / 6;
        const radDir = new THREE.Vector3()
            .addScaledVector(bellRight, Math.cos(ang))
            .addScaledVector(bellUp, Math.sin(ang));
        const p0 = bellPos.clone().addScaledVector(bellTan, 0.14 * S).addScaledVector(radDir, L.rBell * 0.96);
        const p1 = bellPos.clone().addScaledVector(bellTan, 0.50 * S).addScaledVector(radDir, L.rBell * 1.15);
        const p2 = bellPos.clone().addScaledVector(bellTan, 0.86 * S).addScaledVector(radDir, L.rBell * 1.00);
        const fangMesh = makeMesh(
            `serpent_bell_fang_${fi + 1}`,
            makeTaperedTube([[p0.x, p0.y, p0.z], [p1.x, p1.y, p1.z], [p2.x, p2.y, p2.z]], [0.115 * S, 0.068 * S, 0.014 * S], 8, 8, { capEnds: true }),
            matBoneTip
        );
        animGroup.add(fangMesh);
    }

    // 7 Dorsal Serpent Osteoderm Spines Marching Along the Outer Curve
    const spineGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18 * S, 0.44 * S, 0.28 * S, 0.04 * S, 1, 2.4, 0.35)));
    for (let si = 0; si < 7; si++) {
        const u = 0.22 + si * 0.105;
        const pt = hornCurve.getPoint(u);
        const tan = hornCurve.getTangent(u).normalize();
        const rLocal = evalHornR(u);
        const sideVec = new THREE.Vector3().crossVectors(UP, tan).normalize();
        const dorsalVec = new THREE.Vector3().crossVectors(tan, sideVec).normalize();
        if (dorsalVec.y < 0) dorsalVec.negate();
        const sp = makeMesh(`serpent_dorsal_spine_${si + 1}`, spineGeo, matBoneTip);
        const sc = 0.72 + si * 0.10;
        sp.scale.set(sc, sc * 1.15, sc);
        sp.position.copy(pt).addScaledVector(dorsalVec, rLocal + 0.08 * S * sc);
        sp.quaternion.setFromUnitVectors(UP, dorsalVec);
        sp.rotateZ((rand() - 0.5) * 0.08);
        animGroup.add(sp);
    }
    spineGeo.dispose();

    // Sculpted Bronze Mouthpiece & Blowing Step Platform (Back-3/4 Storytelling)
    const mouthPos = hornCurve.getPoint(0);
    const mouthTan = hornCurve.getTangent(0).normalize().negate();
    const mouthGeo = makeLatheProfile([
        [0, -0.06 * S],
        [L.rMouth * 1.18, -0.06 * S],
        [L.rMouth * 1.04, 0.10 * S],
        [L.rMouth * 0.88, 0.22 * S],
        [L.rMouth * 1.32, 0.34 * S],
        [L.rMouth * 1.24, 0.40 * S],
        [0, 0.36 * S]
    ], 16);
    const mouthpiece = markNamedPart(makeMesh('serpent_horn_mouthpiece', mouthGeo, matBrass));
    mouthpiece.position.copy(mouthPos);
    mouthpiece.quaternion.setFromUnitVectors(UP, mouthTan);
    animGroup.add(mouthpiece);
    mouthGeo.dispose();

    const blowerPlat = makeMesh('horn_blower_platform', makeRoundedBox(1.16 * S, 0.24 * S, 1.06 * S, 0.04 * S, 1, 2.5), matTimber);
    blowerPlat.position.set(-1.68 * S, L.deckY + 0.11 * S, -1.48 * S);
    animGroup.add(blowerPlat);

    // 3. Forged Iron/Brass Binding Bands & Rivets (Controlled by `bandCount` structure knob)
    const rivetGeo = new THREE.SphereGeometry(0.055 * S, 7, 6);
    for (let bi = 0; bi < bandCount; bi++) {
        const u = 0.14 + (bi / Math.max(1, bandCount - 1)) * 0.72;
        const pt = hornCurve.getPoint(u);
        const tan = hornCurve.getTangent(u).normalize();
        const rLocal = evalHornR(u);
        const rRing = rLocal + 0.045 * S;
        const ringPts = [];
        for (let k = 0; k < 14; k++) {
            const a = (k / 14) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, 0, Math.sin(a) * rRing]);
        }
        const bandMat = bi % 2 === 0 ? matIron : matBrass;
        const bandMesh = makeMesh(
            `horn_forged_band_${bi + 1}`,
            makeTaperedTube(ringPts, 0.068 * S, 18, 8, { profile: 'rect', aspect: 1.45, closed: true }),
            bandMat
        );
        bandMesh.position.copy(pt);
        bandMesh.quaternion.setFromUnitVectors(UP, tan);
        animGroup.add(bandMesh);

        const bRef = Math.abs(tan.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
        const bRight = new THREE.Vector3().crossVectors(bRef, tan).normalize();
        const bUp = new THREE.Vector3().crossVectors(tan, bRight).normalize();
        for (let ri = 0; ri < 4; ri++) {
            const ra = (ri / 4) * Math.PI * 2 + 0.4;
            const rDir = new THREE.Vector3().addScaledVector(bRight, Math.cos(ra)).addScaledVector(bUp, Math.sin(ra));
            const riv = makeMesh(`horn_band_${bi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
            riv.position.copy(pt).addScaledVector(rDir, rRing + 0.048 * S);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // 4. Heavy Timber-and-Iron Cradle Trestles (Zero Floating, Embedded Struts)
    const cradleStations = [
        { tag: 'rear', u: 0.24, spreadX: 0.88 * S, spreadZ: 0.56 * S },
        { tag: 'front', u: 0.54, spreadX: 1.06 * S, spreadZ: 0.68 * S }
    ];
    const shoeGeo = makeRoundedBox(0.30 * S, 0.22 * S, 0.30 * S, 0.03 * S, 1, 2.5);
    for (const cs of cradleStations) {
        const pt = hornCurve.getPoint(cs.u);
        const rLocal = evalHornR(cs.u);
        const yokeY = pt.y - rLocal * 0.72;
        const yokePts = [
            [-rLocal * 1.12, 0.36 * S],
            [-rLocal * 0.78, 0.04 * S],
            [0, -0.10 * S],
            [rLocal * 0.78, 0.04 * S],
            [rLocal * 1.12, 0.36 * S],
            [rLocal * 1.24, -0.26 * S],
            [-rLocal * 1.24, -0.26 * S]
        ];
        const saddle = markNamedPart(makeMesh(
            `cradle_yoke_${cs.tag}`,
            makeBeveledExtrude(yokePts, 0.34 * S, 0.03 * S, { axis: 'z', cornerRadius: 0.03 * S }),
            matTimber
        ));
        saddle.position.set(pt.x, yokeY, pt.z);
        animGroup.add(saddle);

        const footPositions = [
            [pt.x - cs.spreadX, L.deckY, pt.z - cs.spreadZ * 0.5],
            [pt.x + cs.spreadX, L.deckY, pt.z - cs.spreadZ * 0.5],
            [pt.x, L.deckY, pt.z + cs.spreadZ]
        ];
        for (const [fi, fp] of footPositions.entries()) {
            const topAnchor = [
                pt.x + (fi === 0 ? -rLocal * 0.85 : fi === 1 ? rLocal * 0.85 : 0),
                yokeY - 0.14 * S,
                pt.z
            ];
            makeStrutBetween(`cradle_${cs.tag}_strut_${fi + 1}`, fp, topAnchor, [0.11 * S, 0.095 * S], matTimber, {
                parent: animGroup, embed: 0.05 * S
            });
            const shoe = makeMesh(`cradle_${cs.tag}_shoe_${fi + 1}`, shoeGeo, matIron);
            shoe.position.set(fp[0], L.deckY + 0.08 * S, fp[2]);
            animGroup.add(shoe);
        }
    }
    shoeGeo.dispose();

    // 5. Rear Mooring Bollards, Anchor Chains, Cairn Stones & Plinth Moss Accents
    const bollardGeo = makeLatheProfile([
        [0, 0], [0.22 * S, 0], [0.18 * S, 0.12 * S], [0.13 * S, 0.42 * S], [0.17 * S, 0.52 * S], [0, 0.56 * S]
    ], 12);
    const rearAnchorPt = hornCurve.getPoint(0.36);
    for (const [mi, mx, mz] of [[1, -1.95 * S, 0.82 * S], [2, 1.92 * S, -1.55 * S]]) {
        const bol = makeMesh(`mooring_bollard_${mi}`, bollardGeo, matIron);
        bol.position.set(mx, L.deckY - 0.02 * S, mz);
        animGroup.add(bol);
        makeStrutBetween(`anchor_tension_chain_${mi}`, [mx, L.deckY + 0.36 * S, mz], [rearAnchorPt.x, rearAnchorPt.y, rearAnchorPt.z], 0.036 * S, matIron, {
            parent: animGroup, embed: 0.04 * S
        });
    }
    bollardGeo.dispose();

    const cairnSpecs = [
        [1.76 * S, L.deckY + 0.24 * S, -0.35 * S, 0.42 * S, 0.56 * S, 0.38 * S],
        [1.92 * S, L.deckY + 0.14 * S, 0.08 * S, 0.26 * S, 0.32 * S, 0.24 * S],
        [1.56 * S, L.deckY + 0.12 * S, -0.68 * S, 0.24 * S, 0.26 * S, 0.22 * S]
    ];
    for (const [ci, [cx, cy, cz, rx, ry, rz]] of cairnSpecs.entries()) {
        const rock = makeMesh(`nordic_cairn_stone_${ci + 1}`, makeFaceted(makeSmoothBlob(1.0, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: rx, scaleY: ry, scaleZ: rz, seed: 40 + ci })), matStone);
        rock.position.set(cx, cy, cz);
        rock.rotation.y = (rand() - 0.5) * 0.8;
        animGroup.add(rock);
    }

    const mossGeo = makeSmoothBlob(0.34 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15 });
    for (const [mi, mx, mz] of [
        [1, -L.tier2W * 0.48, L.tier2D * 0.46],
        [2, L.tier2W * 0.46, L.tier2D * 0.44],
        [3, -L.tier2W * 0.46, -L.tier2D * 0.46],
        [4, L.tier2W * 0.48, -L.tier2D * 0.44]
    ]) {
        const ms = makeMesh(`plinth_moss_tuft_${mi}`, mossGeo, matMoss);
        ms.position.set(mx, L.plinthH + 0.08 * S, mz);
        ms.rotation.y = (rand() - 0.5) * 1.4;
        animGroup.add(ms);
    }
    mossGeo.dispose();

    // 6. Optional Structure: Flanking Rune Braziers & Asymmetric Nordic War Banner
    if (hasBraziersAndBanner) {
        const bowlGeo = makeLatheProfile([
            [0, 0], [0.22 * S, 0.04 * S], [0.46 * S, 0.28 * S], [0.52 * S, 0.42 * S],
            [0.44 * S, 0.44 * S], [0.36 * S, 0.26 * S], [0, 0.18 * S]
        ], 14);
        const emberGeo = makeSmoothBlob(0.30 * S, { wSeg: 8, hSeg: 6, amp: 0.18, scaleX: 1.05, scaleY: 0.65, scaleZ: 1.05 });

        for (const [bi, [xRatio, zRatio]] of [[1, [-0.74, 0.72]], [2, [0.74, 0.72]]]) {
            const bGroup = new THREE.Group();
            bGroup.name = `nordic_brazier_unit_${bi}`;
            const bowl = makeMesh(`nordic_brazier_bowl_${bi}`, bowlGeo, matIron);
            bowl.position.set(0, 0.62 * S, 0);
            bGroup.add(bowl);

            const ember = makeMesh(`nordic_brazier_ember_${bi}`, emberGeo, matGlow, false);
            ember.position.set(0, 0.94 * S, 0);
            bGroup.add(ember);

            for (let li = 0; li < 3; li++) {
                const la = (li / 3) * Math.PI * 2 + 0.3;
                makeStrutBetween(
                    `brazier_${bi}_leg_${li + 1}`,
                    [Math.cos(la) * 0.34 * S, 0, Math.sin(la) * 0.34 * S],
                    [Math.cos(la) * 0.20 * S, 0.68 * S, Math.sin(la) * 0.20 * S],
                    0.042 * S, matIron, { parent: bGroup, embed: 0.03 * S }
                );
            }
            placeOnPlinth(bGroup, tier2, { xRatio, zRatio, margin: 0.38 * S, embed: 0.03 * S });
            animGroup.add(bGroup);
        }
        bowlGeo.dispose();
        emberGeo.dispose();

        // Asymmetric Viking War Banner Standard (Back-Left)
        const poleX = -2.02 * S, poleZ = -1.62 * S;
        const pole = markNamedPart(makeMesh(
            'viking_banner_pole',
            makeRoundedBox(0.14 * S, L.poleH, 0.14 * S, 0.03 * S, 1, 2.5, 0.78),
            matTimber
        ));
        pole.position.set(poleX, L.deckY + L.poleH * 0.5 - 0.04 * S, poleZ);
        animGroup.add(pole);

        const poleBase = makeMesh('viking_banner_socket_base', makeRoundedBox(0.36 * S, 0.24 * S, 0.36 * S, 0.04 * S, 1, 2.5), matIron);
        poleBase.position.set(poleX, L.deckY + 0.10 * S, poleZ);
        animGroup.add(poleBase);

        const crossY = L.deckY + L.poleH - 0.56 * S;
        const crossBar = makeMesh('viking_banner_crossbar', makeRoundedBox(1.18 * S, 0.09 * S, 0.09 * S, 0.02 * S, 1, 2.5), matTimber);
        crossBar.position.set(poleX, crossY, poleZ + 0.06 * S);
        animGroup.add(crossBar);

        const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.12 * S, 0.46 * S, 4)));
        const finial = makeMesh('viking_banner_spear_finial', finialGeo, matBrass);
        finial.position.set(poleX, L.deckY + L.poleH + 0.16 * S, poleZ);
        animGroup.add(finial);
        finialGeo.dispose();

        const bannerSheet = markNamedPart(makeMesh(
            'viking_war_banner_cloth',
            makeSubdividedSheet(0.96 * S, 1.92 * S, 0.028 * S, {
                segX: 8, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 0.74,
                curveZ: 0.12 * S, pleatAmp: 0.035 * S, pleatCount: 2, centered: false
            }),
            matBanner
        ));
        bannerSheet.position.set(poleX, crossY - 0.04 * S, poleZ + 0.10 * S);
        animGroup.add(bannerSheet);

        const bannerMotifMat = makeCanvasDecal('mat_viking_banner_motif', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
                bgColor: pal.banner, primaryColor: pal.brass, accentColor: pal.bone
            });
        }, { width: 512, height: 512, roughness: 0.72, metalness: 0.08 });
        mountSurfaceDecal('viking_banner_crest_decal', bannerSheet, bannerMotifMat, [0.68 * S, 0.68 * S], {
            face: '+z', offsetUV: [0, 0.12 * S], surfaceOffset: 0.015 * S, parent: animGroup
        });

        for (const sx of [-0.36 * S, 0.36 * S]) {
            makeStrutBetween(`banner_stay_${sx > 0 ? 'l' : 'r'}`, [poleX + sx, crossY, poleZ + 0.06 * S], [poleX, crossY + 0.34 * S, poleZ], 0.022 * S, matIron, {
                parent: animGroup, embed: 0.02 * S
            });
        }
    }

    // 7. Standard Hardware Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 + 0.42 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', animGroup, [bellPos.x, bellPos.y + L.rBell + 0.35 * S, bellPos.z], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addSocket('horn_mouth_fx', animGroup, [bellPos.x + bellTan.x * 0.45 * S, bellPos.y + bellTan.y * 0.45 * S, bellPos.z + bellTan.z * 0.45 * S], [0, 0, 0], { accepts: ['vfx_breath', 'vfx_muzzle'] });

    addAutoCollider([plinthBase, tier2], { name: 'col_serpent_horn_plinth', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider([hornMesh, bellCollar], { name: 'col_serpent_horn_body', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}