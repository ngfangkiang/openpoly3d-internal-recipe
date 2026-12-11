// Asset: horn_drinking_cup | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Nordic Horn Drinking Cup on Forged-Iron & Oak Cradle Stand (loot_pickup / handheld_showcase)
// Modular V1.0 recipe; compiled by scripts/pack.mjs into standalone model.js + manifest.json.

export const meta = {
    id: 'horn_drinking_cup',
    name: 'Nordic Horn Drinking Cup',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_drink', 'tabletop_prop'],
    sceneTags: ['horn', 'cup', 'mead', 'drink', 'viking', 'nordic', 'tavern', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nordic_mead', options: ['nordic_mead', 'obsidian_ale', 'royal_honey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.85, min: 0.45, max: 1.0, step: 0.05 },
        hasFoamCrown: { type: 'boolean', group: 'structure', default: true },
        hasOrnamentTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nordic Mead Horn',
            values: { colorway: 'nordic_mead', accentColor: '', fillRatio: 0.85, hasFoamCrown: true, hasOrnamentTrim: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Travel Horn',
            values: { colorway: 'obsidian_ale', accentColor: '', fillRatio: 0.50, hasFoamCrown: false, hasOrnamentTrim: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Grand Jarl Feast Horn',
            values: { colorway: 'royal_honey', accentColor: '', fillRatio: 1.0, hasFoamCrown: true, hasOrnamentTrim: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Hearthglow Runic Horn',
            values: { colorway: 'nordic_mead', accentColor: '#FF9E2C', fillRatio: 0.90, hasFoamCrown: true, hasOrnamentTrim: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Ceremonial Dark Ale Horn',
            values: { colorway: 'obsidian_ale', accentColor: '#E06B38', fillRatio: 0.65, hasFoamCrown: false, hasOrnamentTrim: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['oak_mead_barrel', 'nordic_feast_platter', 'ironbound_tavern_tankard', 'hearthfire_roast_skewer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
        makeBeveledExtrude, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nordic_mead', 'obsidian_ale', 'royal_honey'], 'nordic_mead');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 1.0, 0.85);
    const hasFoamCrown = options.hasFoamCrown !== undefined ? Boolean(options.hasFoamCrown) : true;
    const hasOrnamentTrim = options.hasOrnamentTrim !== undefined ? Boolean(options.hasOrnamentTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, fillRatio, hasFoamCrown, hasOrnamentTrim, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        nordic_mead: {
            horn: '#E6D2B5',
            mead: '#D98A2B',
            foam: '#FFF6E5',
            brass: '#D4A24C',
            iron: '#3A414A',
            wood: '#8A5B32',
            leather: '#5A3A22',
            runeGlow: '#FF9E2C'
        },
        obsidian_ale: {
            horn: '#4E4742',
            mead: '#A83A28',
            foam: '#F2E5D3',
            brass: '#B8C4D0',
            iron: '#2E333B',
            wood: '#6E4726',
            leather: '#3E2B20',
            runeGlow: '#FF6B3D'
        },
        royal_honey: {
            horn: '#F3E5CE',
            mead: '#F2B438',
            foam: '#FFFBF0',
            brass: '#E6B84C',
            iron: '#454C56',
            wood: '#9C6B3F',
            leather: '#783B28',
            runeGlow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nordic_mead;
    const meadHex = resolveHex(accentColor, pal.mead);
    const runeHex = resolveHex(accentColor, pal.runeGlow);

    const L = strictLayout({
        S,
        plinthW: 0.31 * S,
        plinthH: 0.026 * S,
        plinthD: 0.155 * S,
        plinthCenterX: -0.015 * S,
        inlayY: 0.028 * S,
        rTip: 0.012 * S,
        rMouth: 0.082 * S,
        rCollarThick: 0.009 * S,
        rBandTube: 0.0065 * S,
        rMedallion: 0.030 * S,
        cradleTL: 0.30,
        cradleTR: 0.66,
        gripT0: 0.43,
        gripT1: 0.57,
        fillRatio
    });

    const matHorn = makeMat('mat_horn_body', 'organic_skin', {
        color: pal.horn,
        roughness: 0.46,
        metalness: 0.04,
        aoMode: 'warm',
        microKind: 'horn_bone',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matWood = makeMat('mat_stand_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood',
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_stand_iron', 'secondary_trim', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.85,
        microKind: 'metal'
    });
    const matBrass = makeMat('mat_horn_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_horn_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matFoam = makeMat('mat_mead_foam', 'organic_skin', {
        color: pal.foam,
        roughness: 0.62,
        metalness: 0.0,
        aoMode: 'warm'
    });
    const matMead = makeMat('mat_mead_liquid', 'emissive_core', {
        color: meadHex,
        roughness: 0.12,
        metalness: 0.06,
        emissive: meadHex,
        emissiveIntensity: nightMode ? 0.65 : 0.08,
        dayEmissive: meadHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: meadHex,
        nightEmissiveIntensity: 0.65,
        nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_horn_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B221C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = runeHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.56);
        ctx.lineTo(cx, cy + rad * 0.56);
        ctx.moveTo(cx, cy - rad * 0.12);
        ctx.lineTo(cx - rad * 0.36, cy - rad * 0.44);
        ctx.moveTo(cx, cy - rad * 0.12);
        ctx.lineTo(cx + rad * 0.36, cy - rad * 0.44);
        ctx.moveTo(cx, cy + rad * 0.06);
        ctx.lineTo(cx - rad * 0.28, cy + rad * 0.34);
        ctx.moveTo(cx, cy + rad * 0.06);
        ctx.lineTo(cx + rad * 0.28, cy + rad * 0.34);
        ctx.stroke();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.15,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.35 : 0.15,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nordic_mead;
        const mHex = rHex(applied.accentColor, p.mead);
        const rGlow = rHex(applied.accentColor, p.runeGlow);
        if (matByName.mat_horn_body) matByName.mat_horn_body.color.set(p.horn);
        if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
        if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
        if (matByName.mat_horn_brass) matByName.mat_horn_brass.color.set(p.brass);
        if (matByName.mat_horn_leather) matByName.mat_horn_leather.color.set(p.leather);
        if (matByName.mat_mead_foam) matByName.mat_mead_foam.color.set(p.foam);
        if (matByName.mat_mead_liquid) {
            matByName.mat_mead_liquid.color.set(mHex);
            setDayEmissive(matByName.mat_mead_liquid, mHex, 0.08);
            setNightEmissive(matByName.mat_mead_liquid, mHex, 0.65);
        }
        if (matByName.mat_horn_rune_decal) {
            setDayEmissive(matByName.mat_horn_rune_decal, rGlow, 0.15);
            setNightEmissive(matByName.mat_horn_rune_decal, rGlow, 1.35);
        }
    });

    // Cubic Bezier horn centerline in X-Y plane (t=0 pointed tail, t=1 wide open mouth)
    const P0 = [-0.185 * S, 0.228 * S, 0];
    const P1 = [-0.125 * S, 0.048 * S, 0];
    const P2 = [0.095 * S, 0.038 * S, 0];
    const P3 = [0.128 * S, 0.298 * S, 0];

    const evalHornPos = (t) => {
        const u = 1 - t;
        const b0 = u * u * u;
        const b1 = 3 * u * u * t;
        const b2 = 3 * u * t * t;
        const b3 = t * t * t;
        return [
            b0 * P0[0] + b1 * P1[0] + b2 * P2[0] + b3 * P3[0],
            b0 * P0[1] + b1 * P1[1] + b2 * P2[1] + b3 * P3[1],
            0
        ];
    };

    const evalHornTan = (t) => {
        const u = 1 - t;
        const dx = 3 * u * u * (P1[0] - P0[0]) + 6 * u * t * (P2[0] - P1[0]) + 3 * t * t * (P3[0] - P2[0]);
        const dy = 3 * u * u * (P1[1] - P0[1]) + 6 * u * t * (P2[1] - P1[1]) + 3 * t * t * (P3[1] - P2[1]);
        const len = Math.hypot(dx, dy) || 1;
        return [dx / len, dy / len, 0];
    };

    const evalHornR = (t) => L.rTip + (L.rMouth - L.rTip) * Math.pow(Math.max(0, Math.min(1, t)), 0.82);

    const evalHornNormalXY = (t) => {
        const tan = evalHornTan(t);
        return [-tan[1], tan[0], 0];
    };

    // 1. Primary Sweeping Ox Horn Body
    const hornPath = [];
    const hornStations = [];
    const sampleCount = 16;
    for (let i = 0; i <= sampleCount; i++) {
        const t = 0.02 + (i / sampleCount) * 0.965;
        const r = evalHornR(t);
        const ripple = 1.0 + 0.018 * Math.sin(t * Math.PI * 10) * (1 - t * 0.6);
        hornPath.push(evalHornPos(t));
        hornStations.push({
            t: i / sampleCount,
            profile: 'circle',
            scaleX: r * 0.96 * ripple,
            scaleY: r * 1.02 * ripple
        });
    }
    const hornGeo = makeLoftSurface(hornPath, hornStations, {
        tubularSeg: 24,
        radialSeg: 18,
        normalHint: [0, 0, 1],
        smoothCapNormals: true
    });
    animGroup.add(markNamedPart(makeMesh('horn_body_main', hornGeo, matHorn)));
    hornGeo.dispose();

    // 2. Mouth Assembly (Brass Collar, Rivets, Opaque Glossy Mead, Optional Foam Crown)
    const mouthPos = evalHornPos(0.985);
    const mouthTan = evalHornTan(0.985);
    const mouthAngleZ = Math.atan2(mouthTan[1], mouthTan[0]) - Math.PI * 0.5;
    const mouthGroup = new THREE.Group();
    mouthGroup.name = 'horn_mouth_assembly';
    mouthGroup.position.set(mouthPos[0], mouthPos[1], mouthPos[2]);
    mouthGroup.rotation.z = mouthAngleZ;
    animGroup.add(mouthGroup);

    const rMouthInner = L.rMouth * 0.84;
    const rMouthOuter = L.rMouth + L.rCollarThick;
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rMouthInner, -0.024 * S],
        [rMouthOuter * 0.96, -0.026 * S],
        [rMouthOuter, -0.018 * S],
        [rMouthOuter * 1.04, 0.014 * S],
        [rMouthOuter * 1.02, 0.024 * S],
        [rMouthInner * 1.04, 0.024 * S],
        [rMouthInner, 0.016 * S],
        [rMouthInner, -0.024 * S]
    ], 22));
    mouthGroup.add(markNamedPart(makeMesh('horn_mouth_collar', collarGeo, matBrass)));
    collarGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const riv = makeMesh(`horn_mouth_rivet_${i + 1}`, rivetGeo, matBrass);
        riv.position.set(Math.cos(ang) * (rMouthOuter * 1.01), -0.002 * S, Math.sin(ang) * (rMouthOuter * 1.01));
        mouthGroup.add(riv);
    }
    rivetGeo.dispose();

    const meadSurfaceY = -0.012 * S + L.fillRatio * 0.028 * S;
    const meadGeo = makeLatheProfile([
        [0, meadSurfaceY - 0.014 * S],
        [rMouthInner * 1.02, meadSurfaceY - 0.014 * S],
        [rMouthInner * 1.02, meadSurfaceY],
        [rMouthInner * 0.72, meadSurfaceY + 0.004 * S],
        [0, meadSurfaceY + 0.005 * S]
    ], 18);
    mouthGroup.add(markNamedPart(makeMesh('horn_mead_liquid', meadGeo, matMead, false)));
    meadGeo.dispose();

    if (hasFoamCrown) {
        const foamSpecs = [
            [0.0, 0.016, 0.0, 0.044, 1.15, 0.72, 1.10],
            [0.032, 0.014, 0.022, 0.034, 1.05, 0.78, 1.0],
            [-0.030, 0.013, 0.024, 0.033, 1.0, 0.76, 1.05],
            [0.026, 0.012, -0.028, 0.032, 1.05, 0.75, 0.98],
            [-0.028, 0.011, -0.024, 0.031, 0.98, 0.74, 1.02]
        ];
        foamSpecs.forEach(([fx, fy, fz, rad, sx, sy, sz], idx) => {
            const fGeo = makeSmoothBlob(rad * S, {
                wSeg: 12,
                hSeg: 10,
                amp: 0.10,
                freq: 2.6,
                scaleX: sx,
                scaleY: sy,
                scaleZ: sz,
                seed: 41 + idx * 13
            });
            const fMesh = makeMesh(`horn_foam_billow_${idx + 1}`, fGeo, matFoam);
            fMesh.position.set(fx * S, meadSurfaceY + fy * S, fz * S);
            fMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
            mouthGroup.add(idx === 0 ? markNamedPart(fMesh) : fMesh);
            fGeo.dispose();
        });

        const dripSpecs = [
            [0.018, 0.012, rMouthOuter * 0.98, 0.013, 0.9, 1.65, 0.85],
            [-0.014, 0.004, rMouthOuter * 1.01, 0.011, 0.85, 1.45, 0.80]
        ];
        dripSpecs.forEach(([dx, dy, dz, rad, sx, sy, sz], idx) => {
            const dGeo = makeSmoothBlob(rad * S, {
                wSeg: 10,
                hSeg: 8,
                amp: 0.08,
                freq: 2.2,
                scaleX: sx,
                scaleY: sy,
                scaleZ: sz,
                seed: 91 + idx * 7
            });
            const dMesh = makeMesh(`horn_foam_drip_${idx + 1}`, dGeo, matFoam);
            dMesh.position.set(dx * S, meadSurfaceY + dy * S, dz);
            mouthGroup.add(dMesh);
            dGeo.dispose();
        });
    }

    // 3. Tail Ferrule & Finial Cap
    const tailPos = evalHornPos(0.02);
    const tailTan = evalHornTan(0.02);
    const tailAngleZ = Math.atan2(-tailTan[1], -tailTan[0]) - Math.PI * 0.5;
    const tailGroup = new THREE.Group();
    tailGroup.name = 'horn_tail_assembly';
    tailGroup.position.set(tailPos[0], tailPos[1], tailPos[2]);
    tailGroup.rotation.z = tailAngleZ;
    animGroup.add(tailGroup);

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S],
        [L.rTip * 1.55, -0.022 * S],
        [L.rTip * 1.38, 0.004 * S],
        [L.rTip * 1.15, 0.016 * S],
        [L.rTip * 1.45, 0.030 * S],
        [L.rTip * 1.05, 0.044 * S],
        [0, 0.052 * S]
    ], 14));
    tailGroup.add(markNamedPart(makeMesh('horn_tail_finial', finialGeo, matBrass)));
    finialGeo.dispose();

    // 4. Oak & Forged-Iron Cradle Display Stand (grounded flush at y = 0)
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.009 * S, 2, 2.3);
    const plinthMesh = markNamedPart(makeMesh('horn_stand_plinth', plinthGeo, matWood));
    plinthMesh.position.set(L.plinthCenterX, L.plinthH * 0.5 + 0.006 * S, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.036 * S, 0.010 * S, L.plinthD - 0.032 * S, 0.004 * S, 1, 2.2));
    const inlayMesh = makeMesh('horn_stand_iron_inlay', inlayGeo, matIron);
    inlayMesh.position.set(L.plinthCenterX, L.plinthH + 0.008 * S, 0);
    animGroup.add(inlayMesh);
    inlayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.018 * S, 0],
        [0.021 * S, 0.007 * S],
        [0.015 * S, 0.016 * S],
        [0, 0.016 * S]
    ], 12));
    const footOffX = L.plinthW * 0.42;
    const footOffZ = L.plinthD * 0.38;
    let footIdx = 1;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`horn_stand_foot_${footIdx++}`, footGeo, matIron);
            foot.position.set(L.plinthCenterX + sx * footOffX, 0, sz * footOffZ);
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    // Twin Forged Cradle Yokes wrapping around lower horn belly at cradleTL & cradleTR
    const cradleAnchors = [];
    for (const [sideTag, tVal] of [['l', L.cradleTL], ['r', L.cradleTR]]) {
        const cPos = evalHornPos(tVal);
        const cNorm = evalHornNormalXY(tVal);
        const rWrap = evalHornR(tVal) + 0.0045 * S;
        const arcPts = [];
        const arcSegs = 12;
        for (let k = 0; k <= arcSegs; k++) {
            const phi = -Math.PI * 0.62 + (k / arcSegs) * (Math.PI * 1.24);
            const px = cPos[0] - cNorm[0] * Math.cos(phi) * rWrap;
            const py = cPos[1] - cNorm[1] * Math.cos(phi) * rWrap;
            const pz = Math.sin(phi) * rWrap;
            arcPts.push([px, py, pz]);
        }
        const yokeGeo = bakeConvexEdgeHighlight(makeTaperedTube(arcPts, 0.0085 * S, 16, 8, { profile: 'strap', aspect: 1.4 }));
        animGroup.add(markNamedPart(makeMesh(`horn_stand_cradle_${sideTag}`, yokeGeo, matIron)));
        yokeGeo.dispose();

        const botArc = arcPts[Math.floor(arcSegs * 0.5)];
        const stemTop = [botArc[0], botArc[1] + 0.004 * S, 0];
        const stemBot = [botArc[0], L.inlayY, 0];
        makeStrutBetween(`horn_stand_stem_${sideTag}`, stemBot, stemTop, [0.012 * S, 0.010 * S], matIron, {
            embed: 0.012 * S,
            radialSeg: 10,
            parent: animGroup
        });
        cradleAnchors.push([botArc[0], (stemBot[1] + stemTop[1]) * 0.52, 0]);
    }

    makeStrutBetween('horn_stand_crossbar', cradleAnchors[0], cradleAnchors[1], 0.007 * S, matIron, {
        embed: 0.010 * S,
        radialSeg: 8,
        parent: animGroup
    });

    // 5. Optional Ornate Trim (Leather Grip, Twin Brass Bands, Back Buckle, Runic Medallion, Stand Scrolls)
    if (hasOrnamentTrim) {
        const gripPath = [];
        const gripStations = [];
        for (let i = 0; i <= 6; i++) {
            const t = L.gripT0 + (i / 6) * (L.gripT1 - L.gripT0);
            const r = evalHornR(t) + 0.003 * S;
            gripPath.push(evalHornPos(t));
            gripStations.push({ t: i / 6, profile: 'circle', scaleX: r * 0.98, scaleY: r * 1.03 });
        }
        const gripGeo = makeLoftSurface(gripPath, gripStations, {
            tubularSeg: 10,
            radialSeg: 16,
            normalHint: [0, 0, 1],
            smoothCapNormals: false
        });
        animGroup.add(markNamedPart(makeMesh('horn_leather_grip', gripGeo, matLeather)));
        gripGeo.dispose();

        for (const [bIdx, tBand] of [[1, L.gripT0], [2, L.gripT1]]) {
            const bPos = evalHornPos(tBand);
            const bNorm = evalHornNormalXY(tBand);
            const rBand = evalHornR(tBand) + 0.006 * S;
            const ringPts = [];
            for (let k = 0; k < 18; k++) {
                const a = (k / 18) * Math.PI * 2;
                ringPts.push([
                    bPos[0] + bNorm[0] * Math.cos(a) * rBand,
                    bPos[1] + bNorm[1] * Math.cos(a) * rBand,
                    Math.sin(a) * rBand
                ]);
            }
            const bandGeo = bakeConvexEdgeHighlight(makeTaperedTube(ringPts, L.rBandTube, 20, 8, {
                profile: 'strap',
                aspect: 1.5,
                closed: true
            }));
            animGroup.add(markNamedPart(makeMesh(`horn_brass_band_${bIdx}`, bandGeo, matBrass)));
            bandGeo.dispose();
        }

        const midT = (L.gripT0 + L.gripT1) * 0.5;
        const midPos = evalHornPos(midT);
        const rMid = evalHornR(midT);

        // Back-3/4 leather strap buckle focal detail
        const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.3));
        const buckleMesh = makeMesh('horn_grip_buckle_back', buckleGeo, matBrass);
        buckleMesh.position.set(midPos[0], midPos[1], -(rMid + 0.007 * S));
        animGroup.add(buckleMesh);
        buckleGeo.dispose();

        // Hanging circular Nordic rune medallion on front (+Z) of grip band
        const medCenter = [midPos[0], midPos[1] - 0.004 * S, rMid + 0.013 * S];
        const ringGeo = new THREE.TorusGeometry(0.009 * S, 0.0028 * S, 6, 12);
        const jumpRing = makeMesh('horn_medallion_ring', ringGeo, matBrass);
        jumpRing.position.set(medCenter[0], medCenter[1] + L.rMedallion * 0.95, medCenter[2] - 0.003 * S);
        jumpRing.rotation.y = Math.PI * 0.5;
        animGroup.add(jumpRing);
        ringGeo.dispose();

        const coinPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            coinPts.push([Math.cos(a) * L.rMedallion, Math.sin(a) * L.rMedallion]);
        }
        const medGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(coinPts, 0.008 * S, 0.0022 * S, { axis: 'z', bevelSegments: 2 }));
        const medMesh = markNamedPart(makeMesh('horn_rune_medallion', medGeo, matBrass));
        medMesh.position.set(medCenter[0], medCenter[1], medCenter[2]);
        animGroup.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal('horn_rune_decal', medMesh, matRuneDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
            face: '+z',
            shape: 'circle',
            surfaceOffset: 0.0042 * S,
            conformToSurface: 'auto'
        });

        // Decorative forged iron scroll brackets on the plinth ends
        for (const [sTag, dir] of [['l', -1], ['r', 1]]) {
            const anchor = dir < 0 ? cradleAnchors[0] : cradleAnchors[1];
            const scrollPts = [
                [anchor[0], anchor[1], 0],
                [anchor[0] + dir * 0.028 * S, anchor[1] + 0.006 * S, 0],
                [anchor[0] + dir * 0.044 * S, L.inlayY + 0.018 * S, 0],
                [anchor[0] + dir * 0.036 * S, L.inlayY + 0.002 * S, 0]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, 0.0055 * S, 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`horn_stand_scroll_${sTag}`, scrollGeo, matIron));
            scrollGeo.dispose();
        }
    }

    // 6. Standard Sockets & Physics Collider
    const gripCenter = evalHornPos(0.5);
    addSocket('pickup_center', animGroup, [gripCenter[0], 0.16 * S, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [gripCenter[0], gripCenter[1], 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(animGroup, { name: 'col_horn_cup_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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