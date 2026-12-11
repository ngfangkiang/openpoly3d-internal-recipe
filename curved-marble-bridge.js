// Asset: curved_marble_bridge | Pack: bridges_tunnels_pack | OpenPoly3D V1.0 Recipe
// Sculpted 6m modular arched marble bridge with vaulted spandrels, turned balustrades, brass lanterns & recessed drains.

export const meta = {
    id: 'curved_marble_bridge',
    name: 'Curved Marble Bridge',
    pack: 'bridges_tunnels_pack',
    archetype: 'road_track_bridge',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 6.0,
    placement: { surface: 'floor', clearanceRadius: 3.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_road_6m', 'tiling_surface', 'bridge_arch_span'],
    sceneTags: ['bridge', 'marble', 'curved', 'arch', 'classical', 'venetian', 'modular', 'canal'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 42, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carrara_white', options: ['carrara_white', 'imperial_jade', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 0.72, min: 0.42, max: 1.02, step: 0.06 },
        balusterCount: { type: 'number', group: 'structure', default: 7, min: 5, max: 9, step: 2 },
        hasLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Carrara Royal Arch', values: { colorway: 'carrara_white', accentColor: '', archHeight: 0.72, balusterCount: 7, hasLanterns: true, nightMode: false } },
        compact_min: { label: 'Low Garden Crossing', values: { colorway: 'carrara_white', accentColor: '', archHeight: 0.42, balusterCount: 5, hasLanterns: false, nightMode: false } },
        grand_max: { label: 'Imperial High Arch', values: { colorway: 'imperial_jade', accentColor: '', archHeight: 1.02, balusterCount: 9, hasLanterns: true, nightMode: false } },
        night_or_state: { label: 'Moonlit Obsidian Span', values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', archHeight: 0.78, balusterCount: 7, hasLanterns: true, nightMode: true } },
        alt_silhouette: { label: 'Open Jade Promenade', values: { colorway: 'imperial_jade', accentColor: '#00E5FF', archHeight: 0.60, balusterCount: 9, hasLanterns: false, nightMode: false } }
    },
    relatedAssets: ['marble_canal_balustrade', 'venetian_stone_pier', 'gilded_bridge_lamp_post', 'classical_river_canal_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeRoundedBox,
        makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeRecessedPanel, makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carrara_white', 'imperial_jade', 'obsidian_gold'], 'carrara_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.42, 1.02, 0.72);
    const balusterCount = clampInt(options.balusterCount, 5, 9, 7);
    const hasLanterns = options.hasLanterns !== undefined ? Boolean(options.hasLanterns) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, archHeight, balusterCount, hasLanterns, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'road_track_bridge', sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        carrara_white: {
            marble: '#F2EFE9', stone: '#B9B5AC', trim: '#D8CFC2',
            brass: '#D4A24C', glass: '#B5E2FA', glow: '#FF9E2C', decalBg: '#EAE3D6', decalInk: '#B88732'
        },
        imperial_jade: {
            marble: '#DCE8DF', stone: '#8FA397', trim: '#A8C4B4',
            brass: '#CFA049', glass: '#9CE8DE', glow: '#5CE6D0', decalBg: '#CBE0D3', decalInk: '#2E6B53'
        },
        obsidian_gold: {
            marble: '#3A3F4B', stone: '#262A33', trim: '#535A6B',
            brass: '#E2B45A', glass: '#8FD3F4', glow: '#FF9E2C', decalBg: '#2F3440', decalInk: '#E2B45A'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.carrara_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const baseDeckY = 0.26;
    const footingH = 0.08;
    const archClearH = Math.max(0.20, baseDeckY + archHeight - 0.30 - footingH);

    const L = strictLayout({
        snap: 6.0,
        halfSnap: 3.0,
        bridgeW: 4.2,
        spandrelThick: 0.20,
        innerCoreW: 3.84,
        abutmentW: 3.76,
        abutmentD: 0.44,
        baseDeckY,
        footingH,
        archH: archHeight,
        archSpanHalf: 2.16,
        archClearH,
        curbOffsetX: 1.92,
        curbH: 0.14,
        curbW: 0.24,
        railH: 0.84,
        newelZ: 2.66,
        newelW: 0.34,
        balusterCount,
        hasLanterns: hasLanterns ? 1 : 0,
        smoothness: roleProfile.smoothness || 2.45
    });

    const deckTopY = (z) => {
        const u = clamp(z / L.halfSnap, -1, 1, 0);
        return L.baseDeckY + L.archH * (1 - u * u);
    };
    const deckSlopeRad = (z) => {
        const dydz = (-2 * L.archH * z) / (L.halfSnap * L.halfSnap);
        return Math.atan2(dydz, 1);
    };
    const archSoffitY = (z) => {
        const ratio = clamp(z / L.archSpanHalf, -1, 1, 0);
        return L.footingH + L.archClearH * Math.sqrt(Math.max(0, 1 - ratio * ratio));
    };

    const matMarble = makeMat('mat_bridge_marble', 'primary_surface', {
        color: pal.marble, roughness: 0.46, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.28, weathering: 'subtle', aoMode: 'warm'
    });
    const matStone = makeMat('mat_bridge_stone_base', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.45, weathering: 'subtle', aoMode: 'warm'
    });
    const matTrim = makeMat('mat_bridge_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.56, metalness: 0.04,
        microTexture: true, microKind: 'stone', normalScale: 0.30, weathering: 'subtle', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_bridge_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        microTexture: true, microKind: 'metal', normalScale: 0.22
    });
    const matGlass = makeMat('mat_bridge_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_bridge_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matMedallion = makeCanvasDecal('mat_bridge_medallion', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.46;
        ctx.fillStyle = pal.decalBg;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.decalInk;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.018;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.68, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2;
            ctx.save();
            ctx.translate(cx, cy);
            ctx.rotate(ang);
            ctx.fillStyle = pal.decalInk;
            ctx.beginPath();
            ctx.moveTo(0, -rOuter * 0.16);
            ctx.quadraticCurveTo(rOuter * 0.14, -rOuter * 0.40, 0, -rOuter * 0.60);
            ctx.quadraticCurveTo(-rOuter * 0.14, -rOuter * 0.40, 0, -rOuter * 0.16);
            ctx.fill();
            ctx.restore();
        }
        ctx.fillStyle = pal.decalInk;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 512, clipCircle: true, roughness: 0.42, metalness: 0.25, polygonOffset: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carrara_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bridge_marble) matByName.mat_bridge_marble.color.set(p.marble);
        if (matByName.mat_bridge_stone_base) matByName.mat_bridge_stone_base.color.set(p.stone);
        if (matByName.mat_bridge_trim) matByName.mat_bridge_trim.color.set(p.trim);
        if (matByName.mat_bridge_brass) matByName.mat_bridge_brass.color.set(p.brass);
        if (matByName.mat_bridge_glass) matByName.mat_bridge_glass.color.set(p.glass);
        if (matByName.mat_bridge_glow) {
            matByName.mat_bridge_glow.color.set(g);
            setDayEmissive(matByName.mat_bridge_glow, g, 0.22);
            setNightEmissive(matByName.mat_bridge_glow, g, 1.55);
        }
    });

    const buildArchProfile = (topOffsetY, zInset) => {
        const pts = [];
        const zLim = L.halfSnap - zInset;
        pts.push([-zLim, 0.012]);
        const archSteps = lodSeg(16, 10);
        for (let i = 0; i <= archSteps; i++) {
            const theta = Math.PI * (1 - i / archSteps);
            const u = L.archSpanHalf * Math.cos(theta);
            const v = L.footingH + L.archClearH * Math.sin(theta);
            pts.push([u, v]);
        }
        pts.push([zLim, 0.012]);
        const deckSteps = lodSeg(16, 10);
        for (let i = 0; i <= deckSteps; i++) {
            const u = zLim - (2 * zLim * i) / deckSteps;
            pts.push([u, deckTopY(u) + topOffsetY]);
        }
        return pts;
    };

    const archCorePts = buildArchProfile(-0.025, 0.032);
    const archCoreGeo = makeBeveledExtrude(archCorePts, L.innerCoreW, 0.014, {
        axis: 'x', bevelDepth: 0.012, bevelSegments: 2, creaseDeg: 38
    });
    const archCore = markNamedPart(makeMesh('bridge_arch_vault', archCoreGeo, matStone));
    animGroup.add(archCore);

    const spandrelPts = buildArchProfile(0.012, 0.026);
    const spandrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spandrelPts, L.spandrelThick, 0.016, {
        axis: 'x', bevelDepth: 0.014, bevelSegments: 2, creaseDeg: 36
    }));
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const spandrel = markNamedPart(makeMesh(`bridge_spandrel_${tag}`, spandrelGeo, matMarble));
        spandrel.position.set(sgn * (L.bridgeW * 0.5 - L.spandrelThick * 0.5), 0, 0);
        animGroup.add(spandrel);
    }
    spandrelGeo.dispose();

    const abutmentGeo = makeRoundedBox(L.abutmentW, L.baseDeckY - 0.01, L.abutmentD, 0.014, {
        segments: 1, smoothness: L.smoothness, flatAxes: ['z']
    });
    const expJointGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW - 0.56, 0.022, 0.08, 0.005, 1, 2.5));
    for (const zSgn of [-1, 1]) {
        const tag = zSgn < 0 ? 'entry' : 'exit';
        const abut = markNamedPart(makeMesh(`bridge_abutment_${tag}`, abutmentGeo, matStone));
        abut.position.set(0, (L.baseDeckY - 0.01) * 0.5, zSgn * (L.halfSnap - L.abutmentD * 0.5));
        animGroup.add(abut);

        const jz = zSgn * (L.halfSnap - 0.14);
        const joint = makeMesh(`bridge_expansion_joint_${tag}`, expJointGeo, matBrass);
        joint.position.set(0, deckTopY(jz) + 0.006, jz);
        joint.rotation.x = -deckSlopeRad(jz);
        animGroup.add(joint);
    }
    abutmentGeo.dispose();
    expJointGeo.dispose();

    const paverCount = 11;
    const paverSpanZ = (L.snap - 0.44) / paverCount;
    const paverGeo = makeRoundedBox(L.innerCoreW - 0.24, 0.045, paverSpanZ * 0.90, 0.009, 1, 2.5);
    const runnerGeo = makeRoundedBox(0.86, 0.020, paverSpanZ * 0.84, 0.005, 1, 2.5);
    for (let i = 0; i < paverCount; i++) {
        const pz = -L.halfSnap + 0.22 + (i + 0.5) * paverSpanZ;
        const py = deckTopY(pz);
        const slope = deckSlopeRad(pz);

        const paver = makeMesh(`bridge_paver_${i + 1}`, paverGeo, i % 2 === 0 ? matMarble : matStone);
        paver.position.set(0, py - 0.012, pz);
        paver.rotation.x = -slope;
        animGroup.add(paver);

        const runner = makeMesh(`bridge_center_inlay_${i + 1}`, runnerGeo, matTrim);
        runner.position.set(0, py + 0.014, pz);
        runner.rotation.x = -slope;
        animGroup.add(runner);
    }
    paverGeo.dispose();
    runnerGeo.dispose();

    const archRingSegs = lodSeg(18, 12);
    const archRingPtsL = [];
    const archRingPtsR = [];
    for (let i = 0; i <= archRingSegs; i++) {
        const theta = Math.PI * (1 - i / archRingSegs);
        const rz = (L.archSpanHalf + 0.03) * Math.cos(theta);
        const ry = L.footingH + (L.archClearH + 0.03) * Math.sin(theta);
        archRingPtsL.push([L.bridgeW * 0.5 + 0.015, ry, rz]);
        archRingPtsR.push([-(L.bridgeW * 0.5 + 0.015), ry, rz]);
    }
    const ringGeoL = bakeConvexEdgeHighlight(makeTaperedTube(archRingPtsL, 0.068, {
        tubularSeg: archRingSegs, radialSeg: lodSeg(8, 6), profile: 'd_trim', aspect: 1.15, normalHint: [1, 0, 0]
    }));
    const ringGeoR = bakeConvexEdgeHighlight(makeTaperedTube(archRingPtsR, 0.068, {
        tubularSeg: archRingSegs, radialSeg: lodSeg(8, 6), profile: 'd_trim', aspect: 1.15, normalHint: [-1, 0, 0]
    }));
    animGroup.add(markNamedPart(makeMesh('bridge_arch_ring_l', ringGeoL, matTrim)));
    animGroup.add(markNamedPart(makeMesh('bridge_arch_ring_r', ringGeoR, matTrim)));

    const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.30, 0.26, 0.016, 1, 2.4, 1.14));
    const keyBracketGeo = makeRoundedBox(0.06, 0.045, 0.30, 0.008, 1, 2.5);
    const keyY = archSoffitY(0) + 0.13;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const kx = sgn * (L.bridgeW * 0.5 + 0.032);
        const keystone = markNamedPart(makeMesh(`bridge_keystone_${tag}`, keystoneGeo, matTrim));
        keystone.position.set(kx, keyY, 0);
        animGroup.add(keystone);

        const capBracket = makeMesh(`bridge_keystone_cap_${tag}`, keyBracketGeo, matBrass);
        capBracket.position.set(kx + sgn * 0.012, keyY + 0.155, 0);
        animGroup.add(capBracket);

        mountSurfaceDecal(`bridge_crest_decal_${tag}`, keystone, matMedallion, [0.18, 0.18], {
            face: sgn > 0 ? '+x' : '-x', shape: 'circle', surfaceOffset: 0.0045
        });
    }
    keystoneGeo.dispose();
    keyBracketGeo.dispose();

    const balusterH = L.railH - L.curbH + 0.06;
    const balusterProfile = [
        [0.0, 0.0],
        [0.068, 0.0],
        [0.066, 0.07],
        [0.044, 0.13],
        [0.072, balusterH * 0.38],
        [0.062, balusterH * 0.58],
        [0.036, balusterH * 0.78],
        [0.062, balusterH * 0.90],
        [0.066, balusterH],
        [0.0, balusterH]
    ];
    const balusterGeo = bakeConvexEdgeHighlight(makeLatheProfile(balusterProfile, lodSeg(8, 6)));

    const newelBaseGeo = makeRoundedBox(L.newelW + 0.06, 0.12, L.newelW + 0.06, 0.015, 1, 2.4);
    const newelBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW, 0.94, L.newelW, 0.018, 1, 2.4));
    const newelPanelGeo = makeRecessedPanel(L.newelW - 0.10, 0.52, 0.04, 0.032, 0.024, 0.006, { upAxis: '+z' });
    const newelCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.newelW + 0.07, 0.09, L.newelW + 0.07, 0.014, 1, 2.3));

    const apexBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.90, 0.32, 0.016, 1, 2.4));
    const apexCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36, 0.08, 0.38, 0.014, 1, 2.3));

    const orbFinialProfile = [
        [0.0, 0.0], [0.11, 0.0], [0.095, 0.05], [0.055, 0.10],
        [0.105, 0.19], [0.105, 0.26], [0.06, 0.32], [0.0, 0.34]
    ];
    const orbFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile(orbFinialProfile, lodSeg(10, 8)));

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.06, 0.24, 0.012, 1, 2.4));
    const lanternGlassGeo = makeRoundedBox(0.17, 0.24, 0.17, 0.012, 1, 2.5);
    const lanternCoreGeo = makeLatheProfile([
        [0.0, 0.0], [0.042, 0.02], [0.048, 0.09], [0.026, 0.16], [0.0, 0.19]
    ], lodSeg(8, 6));
    const lanternRoofGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.0, 0.0], [0.19, 0.0], [0.17, 0.04], [0.10, 0.11], [0.04, 0.16], [0.018, 0.23], [0.0, 0.25]
    ], lodSeg(8, 6)));

    const drainGeo = makeRecessedPanel(0.24, 0.045, 0.38, 0.032, 0.030, 0.005, { upAxis: '+y' });
    const glowPipGeo = makeRoundedBox(0.036, 0.042, 0.12, 0.006, 1, 2.6);

    const railPathSteps = lodSeg(16, 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cx = sgn * L.curbOffsetX;

        const curbPath = [];
        const railPath = [];
        for (let i = 0; i <= railPathSteps; i++) {
            const z = -L.newelZ + (2 * L.newelZ * i) / railPathSteps;
            const yDeck = deckTopY(z);
            curbPath.push([cx, yDeck + L.curbH * 0.5 - 0.02, z]);
            railPath.push([cx, yDeck + L.railH, z]);
        }

        const curbGeo = makeLoftSurface(curbPath, [
            { t: 0, profile: 'rect', scaleX: L.curbH, scaleY: L.curbW },
            { t: 1, profile: 'rect', scaleX: L.curbH, scaleY: L.curbW }
        ], { tubularSeg: railPathSteps, radialSeg: 4, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] });
        animGroup.add(markNamedPart(makeMesh(`bridge_curb_${tag}`, curbGeo, matMarble)));

        const railGeo = bakeConvexEdgeHighlight(makeLoftSurface(railPath, [
            { t: 0, profile: 'd_trim', scaleX: 0.095, scaleY: 0.19 },
            { t: 1, profile: 'd_trim', scaleX: 0.095, scaleY: 0.19 }
        ], { tubularSeg: railPathSteps, radialSeg: lodSeg(8, 6), normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }));
        animGroup.add(markNamedPart(makeMesh(`bridge_handrail_${tag}`, railGeo, matMarble)));

        const apexY = deckTopY(0);
        const apexPillar = markNamedPart(makeMesh(`bridge_apex_pillar_${tag}`, apexBodyGeo, matMarble));
        apexPillar.position.set(cx, apexY + 0.43, 0);
        animGroup.add(apexPillar);

        const apexCap = makeMesh(`bridge_apex_cap_${tag}`, apexCapGeo, matTrim);
        apexCap.position.set(cx, apexY + 0.90, 0);
        animGroup.add(apexCap);

        const apexFinial = makeMesh(`bridge_apex_finial_${tag}`, orbFinialGeo, hasLanterns ? matBrass : matMarble);
        apexFinial.position.set(cx, apexY + 0.93, 0);
        animGroup.add(apexFinial);

        const halfBals = Math.floor(L.balusterCount / 2);
        for (const zHalf of [-1, 1]) {
            const zStart = zHalf * 0.34;
            const zEnd = zHalf * (L.newelZ - 0.32);
            for (let b = 0; b < halfBals; b++) {
                const frac = (b + 0.5) / halfBals;
                const bz = zStart + (zEnd - zStart) * frac;
                const by = deckTopY(bz) + L.curbH - 0.045;
                const bal = makeMesh(`bridge_baluster_${tag}_${zHalf > 0 ? 'f' : 'b'}_${b + 1}`, balusterGeo, matMarble);
                bal.position.set(cx, by, bz);
                animGroup.add(bal);
            }
        }

        for (const zSgn of [-1, 1]) {
            const endTag = zSgn < 0 ? 'entry' : 'exit';
            const nz = zSgn * L.newelZ;
            const ny = deckTopY(nz);

            const nBase = makeMesh(`bridge_newel_base_${tag}_${endTag}`, newelBaseGeo, matTrim);
            nBase.position.set(cx, ny + 0.04, nz);
            animGroup.add(nBase);

            const nBody = markNamedPart(makeMesh(`bridge_newel_${tag}_${endTag}`, newelBodyGeo, matMarble));
            nBody.position.set(cx, ny + 0.48, nz);
            animGroup.add(nBody);

            const nPanel = makeMesh(`bridge_newel_panel_${tag}_${endTag}`, newelPanelGeo, matTrim);
            nPanel.position.set(cx, ny + 0.48, nz + zSgn * (L.newelW * 0.5 + 0.008));
            if (zSgn < 0) nPanel.rotation.y = Math.PI;
            animGroup.add(nPanel);

            const nCap = makeMesh(`bridge_newel_cap_${tag}_${endTag}`, newelCapGeo, matTrim);
            nCap.position.set(cx, ny + 0.98, nz);
            animGroup.add(nCap);

            const topY = ny + 1.02;
            if (hasLanterns) {
                const lBase = makeMesh(`bridge_lantern_base_${tag}_${endTag}`, lanternBaseGeo, matBrass);
                lBase.position.set(cx, topY + 0.025, nz);
                animGroup.add(lBase);

                const lGlass = markNamedPart(makeMesh(`bridge_lantern_glass_${tag}_${endTag}`, lanternGlassGeo, matGlass, false));
                lGlass.position.set(cx, topY + 0.165, nz);
                animGroup.add(lGlass);

                const lCore = makeMesh(`bridge_lantern_core_${tag}_${endTag}`, lanternCoreGeo, matGlow, false);
                lCore.position.set(cx, topY + 0.065, nz);
                animGroup.add(lCore);

                for (const mx of [-0.088, 0.088]) {
                    for (const mz of [-0.088, 0.088]) {
                        makeStrutBetween(
                            `bridge_lantern_mullion_${tag}_${endTag}_${mx > 0 ? 'p' : 'n'}${mz > 0 ? 'p' : 'n'}`,
                            [cx + mx, topY + 0.04, nz + mz],
                            [cx + mx, topY + 0.29, nz + mz],
                            0.011, matBrass, { radialSeg: 6, parent: animGroup }
                        );
                    }
                }

                const lRoof = makeMesh(`bridge_lantern_roof_${tag}_${endTag}`, lanternRoofGeo, matBrass);
                lRoof.position.set(cx, topY + 0.28, nz);
                animGroup.add(lRoof);
            } else {
                const finial = makeMesh(`bridge_newel_finial_${tag}_${endTag}`, orbFinialGeo, matMarble);
                finial.position.set(cx, topY - 0.005, nz);
                animGroup.add(finial);
            }

            const drainZ = zSgn * 2.04;
            const drain = markNamedPart(makeMesh(`bridge_drain_${tag}_${endTag}`, drainGeo, matBrass));
            drain.position.set(cx - sgn * 0.28, deckTopY(drainZ) - 0.008, drainZ);
            drain.rotation.x = -deckSlopeRad(drainZ);
            animGroup.add(drain);
        }

        for (const gz of [-1.75, -0.85, 0.85, 1.75]) {
            const gy = deckTopY(gz) + 0.055;
            const pip = makeMesh(`bridge_guide_pip_${tag}_${gz > 0 ? 'f' : 'b'}_${Math.round(Math.abs(gz) * 10)}`, glowPipGeo, matGlow, false);
            pip.position.set(cx - sgn * (L.curbW * 0.5 + 0.008), gy, gz);
            pip.rotation.x = -deckSlopeRad(gz);
            animGroup.add(pip);
        }
    }

    balusterGeo.dispose();
    newelBaseGeo.dispose();
    newelBodyGeo.dispose();
    newelPanelGeo.dispose();
    newelCapGeo.dispose();
    apexBodyGeo.dispose();
    apexCapGeo.dispose();
    orbFinialGeo.dispose();
    lanternBaseGeo.dispose();
    lanternGlassGeo.dispose();
    lanternCoreGeo.dispose();
    lanternRoofGeo.dispose();
    drainGeo.dispose();
    glowPipGeo.dispose();

    addSocket('entry_port', animGroup, [0, L.baseDeckY, -L.halfSnap], [0, Math.PI, 0], { accepts: ['road_port'] });
    addSocket('exit_port', animGroup, [0, L.baseDeckY, L.halfSnap], [0, 0, 0], { accepts: ['road_port'] });

    const deckColH = L.baseDeckY + L.archH * 0.65;
    addCollider({
        name: 'col_bridge_deck', type: 'box', parentNode: animGroup,
        center: [0, deckColH * 0.5, 0],
        halfExtents: [L.bridgeW * 0.5 - 0.24, deckColH * 0.5, L.halfSnap],
        layer: 'architecture'
    });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const railColH = L.baseDeckY + L.archH + L.railH;
        addCollider({
            name: `col_bridge_balustrade_${tag}`, type: 'box', parentNode: animGroup,
            center: [sgn * L.curbOffsetX, railColH * 0.5, 0],
            halfExtents: [0.20, railColH * 0.5, L.halfSnap - 0.12],
            layer: 'architecture'
        });
    }

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}