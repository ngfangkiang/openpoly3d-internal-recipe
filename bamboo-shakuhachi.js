// Asset: bamboo_shakuhachi | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Traditional Japanese 1.8-shaku madake bamboo shakuhachi flute on an artisan display cradle.
// Features 7 bamboo nodes, curved nemoto root with root buds, utaguchi horn inlay, 5 lacquered tone holes, rattan wraps, and skinned silk tassel.

export const meta = {
    id: 'bamboo_shakuhachi',
    name: 'Bamboo Shakuhachi Flute',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument', 'artisan_display'],
    sceneTags: ['shakuhachi', 'bamboo', 'flute', 'japanese', 'music', 'artisan', 'wood', 'showcase', 'vinyl_chibi'],
    region: ['east_asia', 'japan'],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'aged_madake', options: ['aged_madake', 'smoked_susudake', 'lacquered_kuro'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fluteLength: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.28, step: 0.06 },
        bindingCount: { type: 'number', group: 'structure', default: 4, min: 2, max: 6, step: 1 },
        hasSilkTassel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Madake Classic', values: { colorway: 'aged_madake', accentColor: '', fluteLength: 1.08, bindingCount: 4, hasSilkTassel: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Smoked Susudake Minimal', values: { colorway: 'smoked_susudake', accentColor: '', fluteLength: 0.90, bindingCount: 2, hasSilkTassel: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Kuro Concert', values: { colorway: 'lacquered_kuro', accentColor: '', fluteLength: 1.28, bindingCount: 6, hasSilkTassel: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Gallery Night Display', values: { colorway: 'aged_madake', accentColor: '#FF9E2C', fluteLength: 1.14, bindingCount: 5, hasSilkTassel: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Zen Unadorned Flute', values: { colorway: 'smoked_susudake', accentColor: '#C93B4B', fluteLength: 1.02, bindingCount: 3, hasSilkTassel: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['japanese_koto_harp', 'taiko_concert_drum', 'shamisen_lute_display', 'biwa_artisan_lute'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLoftSurface,
        makeSmoothBlob, makeLatheProfile, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['aged_madake', 'smoked_susudake', 'lacquered_kuro'], 'aged_madake');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fluteLength = clamp(options.fluteLength, 0.90, 1.28, 1.08);
    const bindingCount = clampInt(options.bindingCount, 2, 6, 4);
    const hasSilkTassel = options.hasSilkTassel !== undefined ? Boolean(options.hasSilkTassel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, fluteLength, bindingCount, hasSilkTassel, nightMode, scale: S });

    const PALETTES = {
        aged_madake: {
            bamboo: '#CCA058', node: '#9A6B32', bore: '#A8241C', ivory: '#FFF6E5',
            stand: '#3B261B', velvet: '#8C2532', rattan: '#4E311B', brass: '#D4A24C', glow: '#FF9E2C'
        },
        smoked_susudake: {
            bamboo: '#73482B', node: '#4B2B17', bore: '#8E1E1A', ivory: '#F5E8D0',
            stand: '#2A201B', velvet: '#274059', rattan: '#352012', brass: '#C79646', glow: '#FFB347'
        },
        lacquered_kuro: {
            bamboo: '#2B2625', node: '#47362D', bore: '#C92A22', ivory: '#FFF9ED',
            stand: '#523421', velvet: '#3A5A46', rattan: '#6E4B28', brass: '#E2B456', glow: '#FFD166'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.aged_madake;
    const accentHex = resolveHex(accentColor, pal.velvet);
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        fluteLen: fluteLength * S,
        halfFluteL: fluteLength * 0.5 * S,
        rTube: 0.034 * S,
        footH: 0.024 * S,
        plinthW: Math.max(0.68, fluteLength * 0.72) * S,
        plinthH: 0.088 * S,
        plinthD: 0.36 * S,
        fluteBaseY: 0.34 * S,
        fluteTiltY: 0.052 * S,
        cradleThickX: 0.036 * S,
        cradleHalfD: 0.088 * S,
        tCradleL: 0.25,
        tCradleR: 0.77,
        bindingCount,
        hasSilkTassel
    });

    const plinthTopY = L.footH + L.plinthH;

    const matBamboo = makeMat('mat_shakuhachi_bamboo', 'wood_natural', {
        color: pal.bamboo, roughness: 0.44, metalness: 0.04,
        hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.38, microKind: 'wood', weathering: 'subtle'
    });
    const matBambooNode = makeMat('mat_shakuhachi_node', 'secondary_trim', {
        color: pal.node, roughness: 0.62, metalness: 0.03, microKind: 'wood'
    });
    const matBoreLacquer = makeMat('mat_shakuhachi_lacquer', 'primary_surface', {
        color: pal.bore, roughness: 0.14, metalness: 0.08,
        hdrClearcoat: 0.80, hdrClearcoatRoughness: 0.12
    });
    const matIvory = makeMat('mat_shakuhachi_ivory', 'organic_skin', {
        color: pal.ivory, roughness: 0.16, metalness: 0.04, aoMode: 'warm'
    });
    const matStandWood = makeMat('mat_shakuhachi_stand', 'wood_natural', {
        color: pal.stand, roughness: 0.74, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_shakuhachi_velvet', 'cloth_accent', {
        color: accentHex, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRattan = makeMat('mat_shakuhachi_rattan', 'secondary_trim', {
        color: pal.rattan, roughness: 0.78, metalness: 0.03, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_shakuhachi_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_shakuhachi_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.aged_madake;
        const aHex = rHex(applied.accentColor, p.velvet);
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shakuhachi_bamboo) matByName.mat_shakuhachi_bamboo.color.set(p.bamboo);
        if (matByName.mat_shakuhachi_node) matByName.mat_shakuhachi_node.color.set(p.node);
        if (matByName.mat_shakuhachi_lacquer) matByName.mat_shakuhachi_lacquer.color.set(p.bore);
        if (matByName.mat_shakuhachi_ivory) matByName.mat_shakuhachi_ivory.color.set(p.ivory);
        if (matByName.mat_shakuhachi_stand) matByName.mat_shakuhachi_stand.color.set(p.stand);
        if (matByName.mat_shakuhachi_velvet) matByName.mat_shakuhachi_velvet.color.set(aHex);
        if (matByName.mat_shakuhachi_rattan) matByName.mat_shakuhachi_rattan.color.set(p.rattan);
        if (matByName.mat_shakuhachi_brass) matByName.mat_shakuhachi_brass.color.set(p.brass);
        if (matByName.mat_shakuhachi_glow) {
            matByName.mat_shakuhachi_glow.color.set(gHex);
            setDayEmissive(matByName.mat_shakuhachi_glow, gHex, 0.20);
            setNightEmissive(matByName.mat_shakuhachi_glow, gHex, 1.40);
        }
    });

    const nodeTs = [0.06, 0.14, 0.26, 0.42, 0.58, 0.74, 0.90];

    const evalFluteCenter = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const rootCurve = Math.pow(Math.max(0, 1 - u / 0.28), 2.15);
        const x = -L.halfFluteL + u * L.fluteLen;
        const y = L.fluteBaseY + u * L.fluteTiltY + rootCurve * 0.030 * S;
        const z = rootCurve * 0.056 * S;
        return [x, y, z];
    };

    const evalFluteTangent = (t) => {
        const eps = 0.008;
        const p0 = evalFluteCenter(Math.max(0, t - eps));
        const p1 = evalFluteCenter(Math.min(1, t + eps));
        return new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]).normalize();
    };

    const evalFluteR = (t) => {
        const u = Math.max(0, Math.min(1, t));
        const rootFlare = Math.pow(Math.max(0, 1 - u / 0.24), 2.0) * 0.44;
        const shaftTaper = 1.05 - 0.10 * u;
        let nodeBump = 0;
        for (const nt of nodeTs) {
            const d = (u - nt) / 0.017;
            nodeBump += 0.14 * Math.exp(-d * d);
        }
        return L.rTube * (shaftTaper + rootFlare + nodeBump);
    };

    const alignYToVec = (vec) => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), vec.clone().normalize());

    // 1. Artisan Wooden Display Plinth & Feet
    const plinth = markNamedPart(makeMesh('stand_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.018 * S, 3, roleProfile.smoothness), matStandWood));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const footGeo = makeRoundedBox(0.092 * S, L.footH + 0.010 * S, 0.084 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matStandWood);
            foot.position.set(sx * (L.plinthW * 0.41), (L.footH + 0.010 * S) * 0.5, sz * (L.plinthD * 0.37));
            animGroup.add(foot);
        }
    }
    footGeo.dispose();

    const velvetMat = markNamedPart(makeMesh('stand_velvet_tray', makeRecessedPanel(L.plinthW * 0.86, 0.022 * S, L.plinthD * 0.72, 0.026 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }), matVelvet));
    velvetMat.position.set(0, plinthTopY + 0.002 * S, 0);
    animGroup.add(velvetMat);

    const glowStrip = markNamedPart(makeMesh('stand_gallery_lightbar', makeRoundedBox(L.plinthW * 0.56, 0.010 * S, 0.012 * S, 0.003 * S, 2, 2.4), matGlow, false));
    glowStrip.position.set(0, plinthTopY + 0.006 * S, -L.plinthD * 0.42);
    animGroup.add(glowStrip);

    // Front Engraved Brass Spec Plaque & Rear Maker's Hanko Seal
    const plaqueBezel = markNamedPart(makeMesh('stand_plaque_bezel', makeRoundedBox(0.28 * S, 0.056 * S, 0.022 * S, 0.006 * S, 2, 2.5), matBrass));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.008 * S, [0, 0, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_shakuhachi_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E1814';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SHAKUHACHI · 1.8', w * 0.5, h * 0.42, w - 64);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = '24px sans-serif';
        ctx2d.fillText('MADAKE BAMBOO · EDO CRAFT', w * 0.5, h * 0.74, w - 64);
    }, {
        width: 512, height: 144,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('stand_plaque_face', plaqueBezel, matPlaqueDecal, [0.24 * S, 0.042 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const rearSealBezel = markNamedPart(makeMesh('stand_rear_seal_bezel', makeRoundedBox(0.064 * S, 0.054 * S, 0.018 * S, 0.005 * S, 2, 2.4), matBrass));
    mountOnBounds(rearSealBezel, plinth, '-z', 0.007 * S, [0, 0, 0], animGroup);

    const matHankoDecal = makeCanvasDecal('mat_shakuhachi_hanko_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#241B16';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#C93B4B';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = '#C93B4B';
        ctx2d.font = 'bold 74px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('尺八', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 224 });
    mountSurfaceDecal('stand_rear_seal_face', rearSealBezel, matHankoDecal, [0.048 * S, 0.040 * S], { face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const claspGeo = makeRoundedBox(0.042 * S, 0.046 * S, 0.016 * S, 0.004 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
        const rearClasp = makeMesh(`stand_rear_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
        rearClasp.position.set(sx * (L.plinthW * 0.42), L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.002 * S);
        animGroup.add(rearClasp);
    }
    claspGeo.dispose();

    // 2. Sculpted Twin Wooden Cradle Uprights & Stretcher Rail (Mathematically Fitted to Flute)
    const pCradleL = evalFluteCenter(L.tCradleL);
    const pCradleR = evalFluteCenter(L.tCradleR);
    const rCradleL = evalFluteR(L.tCradleL);
    const rCradleR = evalFluteR(L.tCradleR);

    const buildCradleUpright = (side, pC, rC) => {
        const ySeat = pC[1] - rC;
        const baseY = plinthTopY - 0.010 * S;
        const hSeat = Math.max(0.08 * S, ySeat - baseY);
        const hWall = hSeat + rC * 1.15;
        const rNotch = rC + 0.005 * S;
        const hwBot = L.cradleHalfD;
        const hwTop = rNotch + 0.022 * S;
        const pts = [
            [-hwBot, 0],
            [hwBot, 0],
            [hwTop * 1.12, hSeat * 0.65],
            [hwTop, hWall],
            [rNotch, hWall],
            [rNotch * 0.82, hSeat + rNotch * 0.35],
            [0, hSeat],
            [-rNotch * 0.82, hSeat + rNotch * 0.35],
            [-rNotch, hWall],
            [-hwTop, hWall],
            [-hwTop * 1.12, hSeat * 0.65]
        ];
        const geo = makeBeveledExtrude(pts, L.cradleThickX, 0.005 * S, { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2 });
        const upright = markNamedPart(makeMesh(`stand_cradle_${side}`, geo, matStandWood));
        upright.position.set(pC[0], baseY, pC[2]);
        animGroup.add(upright);

        const padGeo = makeRoundedBox(L.cradleThickX + 0.006 * S, 0.010 * S, rNotch * 1.65, 0.004 * S, 2, 2.3);
        const pad = makeMesh(`stand_cradle_pad_${side}`, padGeo, matVelvet);
        pad.position.set(pC[0], ySeat - 0.002 * S, pC[2]);
        animGroup.add(pad);
        return { baseY, hSeat };
    };

    const crL = buildCradleUpright('l', pCradleL, rCradleL);
    const crR = buildCradleUpright('r', pCradleR, rCradleR);

    const stretcherSpan = Math.abs(pCradleR[0] - pCradleL[0]) + L.cradleThickX * 0.8;
    const stretcherMidX = (pCradleL[0] + pCradleR[0]) * 0.5;
    const stretcherMidZ = (pCradleL[2] + pCradleR[2]) * 0.5;
    const stretcherY = plinthTopY + Math.min(crL.hSeat, crR.hSeat) * 0.42;

    const stretcher = markNamedPart(makeMesh('stand_stretcher_rail', makeRoundedBox(stretcherSpan, 0.028 * S, 0.024 * S, 0.005 * S, 2, 2.4), matStandWood));
    stretcher.position.set(stretcherMidX, stretcherY, stretcherMidZ);
    animGroup.add(stretcher);

    const capGeo = makeRoundedBox(0.014 * S, 0.034 * S, 0.030 * S, 0.004 * S, 2, 2.4);
    for (const [side, xPos, zPos] of [['l', pCradleL[0] - L.cradleThickX * 0.55, pCradleL[2]], ['r', pCradleR[0] + L.cradleThickX * 0.55, pCradleR[2]]]) {
        const cap = makeMesh(`stand_stretcher_cap_${side}`, capGeo, matBrass);
        cap.position.set(xPos, stretcherY, zPos);
        animGroup.add(cap);
    }
    capGeo.dispose();

    // 3. Hero Bamboo Shakuhachi Body (Curved Loft with 7 Authentic Nodes & Root Flare)
    const sampleCount = 34;
    const flutePath = [];
    const fluteStations = [];
    for (let i = 0; i <= sampleCount; i++) {
        const t = i / sampleCount;
        flutePath.push(evalFluteCenter(t));
        fluteStations.push({ t, profile: 'circle', scale: evalFluteR(t) });
    }
    const bodyGeo = makeLoftSurface(flutePath, fluteStations, {
        tubularSeg: 36, radialSeg: 18, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    const fluteBody = markNamedPart(makeMesh('shakuhachi_bamboo_body', bodyGeo, matBamboo));
    animGroup.add(fluteBody);

    // 7 Authentic Bamboo Node Rings (Fushi)
    nodeTs.forEach((nt, idx) => {
        const p = evalFluteCenter(nt);
        const dir = evalFluteTangent(nt);
        const rNode = evalFluteR(nt);
        const ringGeo = new THREE.TorusGeometry(rNode * 0.995, 0.0046 * S, 8, 20);
        ringGeo.rotateX(Math.PI * 0.5);
        const ring = makeMesh(`shakuhachi_node_fushi_${idx + 1}`, ringGeo, matBambooNode);
        ring.position.set(p[0], p[1], p[2]);
        ring.quaternion.copy(alignYToVec(dir));
        animGroup.add(ring);
        ringGeo.dispose();
    });

    // 4. Mouthpiece End (Utaguchi Blowing Edge, Horn/Ivory Inlay & Vermilion Bore)
    const pMouth = evalFluteCenter(1.0);
    const dirMouth = evalFluteTangent(1.0);
    const rMouth = evalFluteR(1.0);
    const qMouth = alignYToVec(dirMouth);

    const utaguchiCollarGeo = makeLatheProfile([
        [0, -0.012 * S], [rMouth * 1.02, -0.012 * S], [rMouth * 1.04, 0.004 * S],
        [rMouth * 0.96, 0.012 * S], [0, 0.012 * S]
    ], 18);
    const utaguchiCollar = markNamedPart(makeMesh('shakuhachi_utaguchi_collar', utaguchiCollarGeo, matBambooNode));
    utaguchiCollar.position.set(pMouth[0], pMouth[1], pMouth[2]);
    utaguchiCollar.quaternion.copy(qMouth);
    animGroup.add(utaguchiCollar);

    const boreMouthGeo = makeLatheProfile([
        [0, 0], [rMouth * 0.68, 0], [rMouth * 0.64, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const boreMouth = markNamedPart(makeMesh('shakuhachi_utaguchi_bore', boreMouthGeo, matBoreLacquer));
    boreMouth.position.set(pMouth[0] + dirMouth.x * 0.002 * S, pMouth[1] + dirMouth.y * 0.002 * S, pMouth[2] + dirMouth.z * 0.002 * S);
    boreMouth.quaternion.copy(qMouth);
    animGroup.add(boreMouth);

    const inlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.012 * S, 0], [0.012 * S, 0], [0.006 * S, 0.024 * S], [-0.006 * S, 0.024 * S]
    ], 0.007 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 2 }), 0.12);
    const utaguchiInlay = markNamedPart(makeMesh('shakuhachi_utaguchi_inlay', inlayGeo, matIvory));
    utaguchiInlay.position.set(pMouth[0] - dirMouth.x * 0.006 * S, pMouth[1] - dirMouth.y * 0.006 * S, pMouth[2] + rMouth * 0.92);
    utaguchiInlay.rotation.set(0.18, 0, -Math.PI * 0.5);
    animGroup.add(utaguchiInlay);

    // 5. Curved Root End (Nemoto Bell Bore & Organic Bamboo Root Buds)
    const pRoot = evalFluteCenter(0.0);
    const dirRoot = evalFluteTangent(0.0);
    const rRoot = evalFluteR(0.0);
    const qRoot = alignYToVec(dirRoot.clone().negate());

    const boreRootGeo = makeLatheProfile([
        [0, 0], [rRoot * 0.64, 0], [rRoot * 0.58, 0.015 * S], [0, 0.015 * S]
    ], 16);
    const boreRoot = markNamedPart(makeMesh('shakuhachi_nemoto_bore', boreRootGeo, matBoreLacquer));
    boreRoot.position.set(pRoot[0] - dirRoot.x * 0.002 * S, pRoot[1] - dirRoot.y * 0.002 * S, pRoot[2] - dirRoot.z * 0.002 * S);
    boreRoot.quaternion.copy(qRoot);
    animGroup.add(boreRoot);

    const rootRingGeo = new THREE.TorusGeometry(rRoot * 0.86, 0.0065 * S, 8, 20);
    rootRingGeo.rotateX(Math.PI * 0.5);
    const rootRing = makeMesh('shakuhachi_nemoto_lip', rootRingGeo, matBambooNode);
    rootRing.position.set(pRoot[0], pRoot[1], pRoot[2]);
    rootRing.quaternion.copy(qRoot);
    animGroup.add(rootRing);
    rootRingGeo.dispose();

    const budTList = [0.025, 0.04, 0.055, 0.075, 0.032, 0.052, 0.088, 0.105];
    const budAngs = [0.35, 1.25, 2.20, 3.10, 4.05, 4.95, 5.75, 0.85];
    budTList.forEach((bt, idx) => {
        const pb = evalFluteCenter(bt);
        const rb = evalFluteR(bt);
        const ang = budAngs[idx];
        const rBud = (0.0065 + rand() * 0.0030) * S;
        const budGeo = makeSmoothBlob(rBud, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: idx + 11 });
        const bud = makeMesh(`shakuhachi_root_bud_${idx + 1}`, budGeo, matBambooNode);
        bud.position.set(pb[0], pb[1] + Math.sin(ang) * (rb - 0.002 * S), pb[2] + Math.cos(ang) * (rb - 0.002 * S));
        animGroup.add(bud);
    });

    // 6. Five Authentic Tone Holes (4 Front +Z Finger Holes + 1 Rear -Z Thumb Hole)
    const addToneHole = (name, tPos, zSide) => {
        const p = evalFluteCenter(tPos);
        const rShaft = evalFluteR(tPos);
        const rHole = 0.0115 * S;
        const rimGeo = new THREE.TorusGeometry(rHole, 0.0026 * S, 8, 16);
        const rim = makeMesh(`${name}_rim`, rimGeo, matBambooNode);
        rim.position.set(p[0], p[1], p[2] + zSide * (rShaft - 0.0012 * S));
        animGroup.add(rim);
        rimGeo.dispose();

        const coreGeo = makeLatheProfile([
            [0, 0], [rHole * 0.86, 0], [rHole * 0.82, 0.005 * S], [0, 0.005 * S]
        ], 14);
        coreGeo.rotateX(zSide > 0 ? Math.PI * 0.5 : -Math.PI * 0.5);
        const core = makeMesh(`${name}_core`, coreGeo, matBoreLacquer);
        core.position.set(p[0], p[1], p[2] + zSide * (rShaft - 0.0040 * S));
        animGroup.add(core);
    };

    const frontHoleTs = [0.34, 0.46, 0.56, 0.67];
    frontHoleTs.forEach((ht, idx) => addToneHole(`shakuhachi_finger_hole_${idx + 1}`, ht, 1));
    addToneHole('shakuhachi_thumb_hole', 0.74, -1);

    // 7. Parametric Rattan Binding Wraps (Todome) + Brass Pins
    const wrapSlots = [0.19, 0.30, 0.51, 0.62, 0.83, 0.94];
    for (let i = 0; i < L.bindingCount; i++) {
        const wt = wrapSlots[i % wrapSlots.length];
        const pw = evalFluteCenter(wt);
        const dw = evalFluteTangent(wt);
        const rw = evalFluteR(wt);
        const qw = alignYToVec(dw);

        const wrapGeo = makeLatheProfile([
            [0, -0.012 * S], [rw + 0.0028 * S, -0.012 * S],
            [rw + 0.0042 * S, -0.006 * S], [rw + 0.0042 * S, 0.006 * S],
            [rw + 0.0028 * S, 0.012 * S], [0, 0.012 * S]
        ], 18);
        const wrap = markNamedPart(makeMesh(`shakuhachi_rattan_wrap_${i + 1}`, wrapGeo, matRattan));
        wrap.position.set(pw[0], pw[1], pw[2]);
        wrap.quaternion.copy(qw);
        animGroup.add(wrap);

        const pinGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);
        const pin = makeMesh(`shakuhachi_wrap_pin_${i + 1}`, pinGeo, matBrass);
        pin.position.set(pw[0], pw[1] + rw + 0.0028 * S, pw[2]);
        animGroup.add(pin);
        pinGeo.dispose();
    }

    // 8. Optional Braided Silk Cord & Skinned Flowing Tassel
    if (L.hasSilkTassel) {
        const tCord = 0.85;
        const pCord = evalFluteCenter(tCord);
        const dCord = evalFluteTangent(tCord);
        const rCord = evalFluteR(tCord);

        const cordRingGeo = new THREE.TorusGeometry(rCord + 0.003 * S, 0.0052 * S, 8, 18);
        cordRingGeo.rotateX(Math.PI * 0.5);
        const cordRing = makeMesh('shakuhachi_silk_cord_ring', cordRingGeo, matVelvet);
        cordRing.position.set(pCord[0], pCord[1], pCord[2]);
        cordRing.quaternion.copy(alignYToVec(dCord));
        animGroup.add(cordRing);
        cordRingGeo.dispose();

        const knotPos = [pCord[0], pCord[1] - rCord - 0.008 * S, pCord[2] + 0.012 * S];
        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, knotPos, {
            role: 'cloth_chain', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-25, 25] },
            idleMotion: { swayAmpDeg: 4, swayHz: 0.6 }
        }));

        const knotGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.0, seed: 42 });
        tasselPivot.add(makeMesh('shakuhachi_tassel_knot', knotGeo, matVelvet));

        const ferruleGeo = makeLatheProfile([
            [0, -0.022 * S], [0.009 * S, -0.022 * S], [0.007 * S, -0.004 * S], [0, -0.004 * S]
        ], 12);
        tasselPivot.add(makeMesh('shakuhachi_tassel_ferrule', ferruleGeo, matBrass));

        const tasselLen = Math.min(0.145 * S, Math.max(0.095 * S, knotPos[1] - plinthTopY - 0.045 * S));
        const tasselPts = [
            [0, -0.016 * S, 0],
            [0.004 * S, -tasselLen * 0.38, 0.006 * S],
            [-0.003 * S, -tasselLen * 0.72, 0.012 * S],
            [0.005 * S, -tasselLen, 0.016 * S]
        ];
        const tasselRadii = [0.007 * S, 0.012 * S, 0.015 * S, 0.010 * S];
        makeSkinnedTube('shakuhachi_silk_tassel', tasselPts, tasselRadii, matVelvet, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
            profile: 'ribbon', aspect: 1.35, normalHint: [0, 0, 1], pinRoot: true
        });
    }

    // 9. Standard Socket & Analytical Physics Colliders
    const pMid = evalFluteCenter(0.5);
    addSocket('label_anchor', animGroup, [0, pMid[1] + L.rTube + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider([plinth, velvetMat], { name: 'col_shakuhachi_stand', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider([fluteBody], { name: 'col_shakuhachi_flute', type: 'box', parentNode: animGroup, layer: 'prop' });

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