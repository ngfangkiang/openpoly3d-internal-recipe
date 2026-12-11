// Asset: golden_flail | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky vinyl_chibi Paladin Golden Flail with sculpted sun-wing guard,
// articulated interlocked forged chain, 14-spike faceted morningstar orb, solar core crystal, and skinned pommel tassel.

export const meta = {
    id: 'golden_flail',
    name: 'Golden Flail',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'articulated_chain', 'energy_core'],
    sceneTags: ['weapon', 'flail', 'morningstar', 'paladin', 'golden', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.66, min: 0.50, max: 0.84, step: 0.06 },
        headRadius: { type: 'number', group: 'proportion', default: 0.135, min: 0.105, max: 0.175, step: 0.015 },
        chainLinks: { type: 'integer', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Flail', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.66, headRadius: 0.135, chainLinks: 5, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Morningstar', values: { rarity: 'rare', accentColor: '', shaftLength: 0.50, headRadius: 0.105, chainLinks: 3, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Templar Flail', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.84, headRadius: 0.175, chainLinks: 7, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Dawn Flail', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.72, headRadius: 0.145, chainLinks: 5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Siege Flail', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.56, headRadius: 0.165, chainLinks: 4, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'aegis_kite_shield', 'paladin_vinyl_knight', 'golden_aegis_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        makeGroup, makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeFaceted, makeSkinnedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket,
        addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.50, 0.84, 0.66);
    const headRadius = clamp(options.headRadius, 0.105, 0.175, 0.135);
    const chainLinks = clampInt(options.chainLinks, 3, 7, 5);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headRadius, chainLinks, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#C8A862', steel: '#BCC8D6', core: '#323A46', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { gold: '#CFA052', steel: '#B4BBD4', core: '#262436', grip: '#3A2838', tassel: '#7E4FD6', glow: '#A371F7' },
        legendary: { gold: '#D8A648', steel: '#DCE4EC', core: '#2D323C', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.24 * S,
        rGrip: 0.025 * S,
        guardW: 0.24 * S,
        guardThickX: 0.062 * S,
        upperShaftLen: Math.max(0.24, shaftLength - 0.24) * S,
        rShaft: 0.024 * S,
        rHead: headRadius * S,
        spikeLen: headRadius * 0.48 * S,
        rSpikeBase: headRadius * 0.24 * S,
        chainLinks,
        linkHalfH: 0.032 * S,
        linkHalfW: 0.022 * S,
        linkBarT: 0.0085 * S,
        linkPitch: 0.049 * S,
        yokeRingZ: 0.068 * S
    });

    const matGold = makeMat('mat_flail_gold', 'metal_hardware', {
        color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
    });
    const matSteel = makeMat('mat_flail_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matCore = makeMat('mat_flail_core', 'metal_hardware', {
        color: pal.core, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matGrip = makeMat('mat_flail_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matTassel = makeMat('mat_flail_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_flail_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flail_gold) matByName.mat_flail_gold.color.set(p.gold);
        if (matByName.mat_flail_steel) matByName.mat_flail_steel.color.set(p.steel);
        if (matByName.mat_flail_core) matByName.mat_flail_core.color.set(p.core);
        if (matByName.mat_flail_grip) matByName.mat_flail_grip.color.set(p.grip);
        if (matByName.mat_flail_tassel) matByName.mat_flail_tassel.color.set(p.tassel);
        if (matByName.mat_flail_gem) {
            matByName.mat_flail_gem.color.set(g);
            setDayEmissive(matByName.mat_flail_gem, g, 0.35);
            setNightEmissive(matByName.mat_flail_gem, g, 1.45);
        }
    });

    const shaftGroup = markNamedPart(makeGroup('flail_shaft_assembly'));
    animGroup.add(shaftGroup);

    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral'
    });
    shaftGroup.add(markNamedPart(gripRes.group));

    const guardY = gripRes.topY + 0.022 * S;
    const hw = L.guardW * 0.5;
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, 0.024 * S], [-hw * 0.68, -0.024 * S], [0, -0.036 * S],
        [hw * 0.68, -0.024 * S], [hw, 0.024 * S], [hw * 0.84, 0.048 * S],
        [hw * 0.34, 0.032 * S], [0, 0.048 * S], [-hw * 0.34, 0.032 * S], [-hw * 0.84, 0.048 * S]
    ], L.guardThickX, 0.011 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.14);
    const guardMesh = markNamedPart(makeMesh('flail_handguard', guardGeo, matGold));
    guardMesh.position.set(0, guardY, 0);
    shaftGroup.add(guardMesh);
    guardGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const sz of [-1, 1]) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.guardThickX * 0.72, 0.042 * S, 0.042 * S, 0.010 * S, 2, 2.5));
        const cap = makeMesh(`guard_boss_${sz > 0 ? 'f' : 'b'}`, capGeo, matCore);
        cap.position.set(0, guardY + 0.026 * S, sz * (hw - 0.010 * S));
        shaftGroup.add(cap);
        capGeo.dispose();
        for (const sx of [-1, 1]) {
            const riv = makeMesh(`guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
            riv.position.set(sx * (L.guardThickX * 0.50), guardY + 0.006 * S, sz * (hw * 0.52));
            shaftGroup.add(riv);
        }
    }

    const shaftStartY = guardY + 0.025 * S;
    const shaftTopY = shaftStartY + L.upperShaftLen;
    const shaftSeg = lodSeg(12, 8);
    const shaftCoreGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.18, 0],
        [L.rShaft * 1.12, L.upperShaftLen * 0.08],
        [L.rShaft * 0.94, L.upperShaftLen * 0.22],
        [L.rShaft * 0.98, L.upperShaftLen * 0.55],
        [L.rShaft * 1.14, L.upperShaftLen * 0.82],
        [L.rShaft * 1.38, L.upperShaftLen * 0.94],
        [L.rShaft * 1.32, L.upperShaftLen],
        [0, L.upperShaftLen]
    ], shaftSeg), 0.12);
    const shaftCore = markNamedPart(makeMesh('flail_shaft_core', shaftCoreGeo, matCore));
    shaftCore.position.set(0, shaftStartY, 0);
    shaftGroup.add(shaftCore);
    shaftCoreGeo.dispose();

    const bandFracs = [0.24, 0.52, 0.78];
    for (const [idx, frac] of bandFracs.entries()) {
        const bandY = shaftStartY + L.upperShaftLen * frac;
        const rBand = L.rShaft * (1.16 + idx * 0.08);
        const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.018 * S], [rBand * 0.95, -0.018 * S],
            [rBand * 1.15, -0.008 * S], [rBand * 1.15, 0.008 * S],
            [rBand * 0.95, 0.018 * S], [0, 0.018 * S]
        ], shaftSeg), 0.14);
        const bandMesh = makeMesh(`shaft_collar_band_${idx + 1}`, bandGeo, matGold);
        bandMesh.position.set(0, bandY, 0);
        shaftGroup.add(bandMesh);
        bandGeo.dispose();
    }

    const housingY = shaftTopY + 0.036 * S;
    const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.096 * S, 0.086 * S, 0.016 * S, 2, 2.45), 0.14);
    const housingMesh = markNamedPart(makeMesh('flail_yoke_housing', housingGeo, matGold));
    housingMesh.position.set(0, housingY, 0);
    shaftGroup.add(housingMesh);
    housingGeo.dispose();

    const crestMat = makeCanvasDecal('mat_flail_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        const rays = 8;
        ctx2d.beginPath();
        for (let i = 0; i < rays * 2; i++) {
            const ang = (i * Math.PI) / rays;
            const rr = i % 2 === 0 ? w * 0.34 : w * 0.15;
            const px = w * 0.5 + Math.cos(ang) * rr;
            const py = h * 0.5 + Math.sin(ang) * rr;
            if (i === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = pal.gold;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.10, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.35, clipCircle: true });

    mountSurfaceDecal('yoke_sunburst_crest_l', housingMesh, crestMat, [0.062 * S, 0.062 * S], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: shaftGroup
    });
    mountSurfaceDecal('yoke_sunburst_crest_r', housingMesh, crestMat, [0.062 * S, 0.062 * S], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: shaftGroup
    });

    const lockPinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.012 * S, 0], [0.016 * S, 0.010 * S], [0.011 * S, 0.022 * S], [0, 0.024 * S]
    ], 8), 0.12);
    const lockPin = makeMesh('yoke_asym_lock_pin', lockPinGeo, matSteel);
    lockPin.position.set(0.036 * S, housingY - 0.032 * S, 0.024 * S);
    lockPin.rotation.z = -Math.PI * 0.5;
    shaftGroup.add(lockPin);
    lockPinGeo.dispose();

    const craneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.024 * S, -0.028 * S], [0.024 * S, -0.028 * S],
        [0.064 * S, 0.002 * S], [0.082 * S, 0.024 * S],
        [0.066 * S, 0.048 * S], [0.022 * S, 0.042 * S],
        [-0.018 * S, 0.030 * S]
    ], 0.036 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
    const craneArm = markNamedPart(makeMesh('flail_swivel_yoke_arm', craneGeo, matGold));
    craneArm.position.set(0, housingY + 0.028 * S, 0.006 * S);
    shaftGroup.add(craneArm);
    craneGeo.dispose();

    const finialBaseY = housingY + 0.056 * S;
    const crownCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.032 * S, 0], [0.040 * S, 0.016 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]
    ], 10), 0.14);
    const crownCup = makeMesh('flail_finial_cup', crownCupGeo, matCore);
    crownCup.position.set(0, finialBaseY, -0.004 * S);
    shaftGroup.add(crownCup);
    crownCupGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.064 * S, 0.014 * S, 0.004 * S, 2, 2.4));
        const prong = makeMesh(`finial_crown_prong_${i + 1}`, prongGeo, matGold);
        prong.position.set(Math.cos(ang) * 0.028 * S, finialBaseY + 0.042 * S, -0.004 * S + Math.sin(ang) * 0.028 * S);
        prong.rotation.y = -ang;
        prong.rotation.z = 0.18;
        shaftGroup.add(prong);
        prongGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, finialBaseY + 0.054 * S, -0.004 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)), 0.14);
    corePivot.add(makeMesh('flail_crown_crystal', coreGemGeo, matGem, false));
    coreGemGeo.dispose();

    const yokeRingY = housingY + 0.050 * S;
    const shackleGeo = new THREE.TorusGeometry(0.022 * S, 0.0075 * S, 8, 16);
    const shackleMesh = markNamedPart(makeMesh('flail_swivel_shackle', shackleGeo, matSteel));
    shackleMesh.position.set(0, yokeRingY, L.yokeRingZ);
    shackleMesh.rotation.y = Math.PI * 0.5;
    shaftGroup.add(shackleMesh);
    shackleGeo.dispose();

    const chainPivot = markNamedPart(mountPivotAtLocal('chain_pivot', animGroup, [0, yokeRingY, L.yokeRingZ], {
        role: 'pendulum_chain', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-65, 65], z: [-65, 65] }
    }));
    const chainOffset = makeOffsetGroup(chainPivot, 'chain_offset', { rot: [-0.88, 0, 0] });

    const makeStadiumLoop = (halfW, halfH, segPerArc, ccw) => {
        const pts = [];
        const r = halfW;
        const straight = Math.max(0.001, halfH - r);
        for (let i = 0; i <= segPerArc; i++) {
            const a = (i / segPerArc) * Math.PI;
            pts.push([Math.cos(a) * r, straight + Math.sin(a) * r]);
        }
        for (let i = 0; i <= segPerArc; i++) {
            const a = Math.PI + (i / segPerArc) * Math.PI;
            pts.push([Math.cos(a) * r, -straight + Math.sin(a) * r]);
        }
        return ccw ? pts : pts.reverse();
    };
    const linkOuter = makeStadiumLoop(L.linkHalfW, L.linkHalfH, 6, true);
    const linkInner = makeStadiumLoop(L.linkHalfW - L.linkBarT, L.linkHalfH - L.linkBarT, 6, false);
    const linkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(linkOuter, 0.010 * S, 0.0025 * S, {
        axis: 'z', holes: [linkInner], bevelSegments: 2, cornerRadius: 0
    }), 0.14);

    const firstLinkY = -L.linkHalfH * 0.72;
    for (let i = 0; i < L.chainLinks; i++) {
        const linkMat = i % 2 === 0 ? matGold : matSteel;
        const linkMesh = makeMesh(`flail_chain_link_${i + 1}`, linkGeo, linkMat);
        linkMesh.position.set(0, firstLinkY - i * L.linkPitch, 0);
        linkMesh.rotation.y = (i % 2) * (Math.PI * 0.5);
        chainOffset.add(linkMesh);
    }
    linkGeo.dispose();

    const lastLinkY = firstLinkY - (L.chainLinks - 1) * L.linkPitch;
    const headCenterInChainY = lastLinkY - L.linkHalfH - L.rHead * 0.96;
    const flailHeadPivot = markNamedPart(mountPivotAtLocal('flail_head_pivot', chainOffset, [0, headCenterInChainY, 0], {
        role: 'flail_head', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-45, 45], y: [-180, 180], z: [-45, 45] }
    }));

    const lugRingGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 16);
    const lugRing = makeMesh('flail_head_lug_ring', lugRingGeo, matSteel);
    lugRing.position.set(0, L.rHead + 0.018 * S, 0);
    lugRing.rotation.y = ((L.chainLinks) % 2) * (Math.PI * 0.5);
    flailHeadPivot.add(lugRing);
    lugRingGeo.dispose();

    const lugCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.036 * S, 0.018 * S], [0.026 * S, 0.028 * S], [0, 0.028 * S]
    ], 10), 0.14);
    const lugCollar = makeMesh('flail_head_lug_collar', lugCollarGeo, matGold);
    lugCollar.position.set(0, L.rHead * 0.88, 0);
    flailHeadPivot.add(lugCollar);
    lugCollarGeo.dispose();

    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rHead, 1)), 0.16);
    const orbMesh = markNamedPart(makeMesh('flail_morningstar_orb', orbGeo, matGold));
    flailHeadPivot.add(orbMesh);
    orbGeo.dispose();

    const bandRingGeo = new THREE.TorusGeometry(L.rHead * 0.985, 0.013 * S, 8, lodSeg(20, 12));
    const eqBand = makeMesh('flail_orb_band_eq', bandRingGeo, matCore);
    eqBand.rotation.x = Math.PI * 0.5;
    flailHeadPivot.add(eqBand);

    const merBand = makeMesh('flail_orb_band_meridian', bandRingGeo, matCore);
    flailHeadPivot.add(merBand);
    bandRingGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.016 * S],
        [L.rSpikeBase * 1.18, -0.016 * S],
        [L.rSpikeBase * 1.12, 0.008 * S],
        [L.rSpikeBase * 0.86, 0.014 * S],
        [L.rSpikeBase * 0.48, L.spikeLen * 0.62],
        [L.rSpikeBase * 0.16, L.spikeLen * 0.94],
        [0, L.spikeLen]
    ], 8), 0.16);

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const qAlign = new THREE.Quaternion();
    const spikeDirs = [
        [0, -1, 0],
        [1, 0, 0], [-1, 0, 0], [0.5, 0, 0.866], [-0.5, 0, 0.866], [0.5, 0, -0.866], [-0.5, 0, -0.866],
        [0.62, 0.54, 0.57], [-0.62, 0.54, 0.57], [0.62, 0.54, -0.57], [-0.62, 0.54, -0.57],
        [0, -0.58, 0.81], [0.70, -0.58, -0.41], [-0.70, -0.58, -0.41]
    ];
    for (const [idx, rawDir] of spikeDirs.entries()) {
        dirVec.set(rawDir[0], rawDir[1], rawDir[2]).normalize();
        qAlign.setFromUnitVectors(upVec, dirVec);
        const spikeMat = idx % 2 === 0 ? matSteel : matGold;
        const spike = makeMesh(`flail_spike_${idx + 1}`, spikeGeo, spikeMat);
        spike.position.copy(dirVec).multiplyScalar(L.rHead * 0.94);
        spike.quaternion.copy(qAlign);
        flailHeadPivot.add(spike);
    }
    spikeGeo.dispose();

    const runeStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.12);
    const runeAngles = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    for (const [idx, ang] of runeAngles.entries()) {
        const stud = makeMesh(`flail_orb_rune_${idx + 1}`, runeStudGeo, matGem, false);
        stud.position.set(Math.cos(ang) * L.rHead * 0.98, 0, Math.sin(ang) * L.rHead * 0.98);
        flailHeadPivot.add(stud);
    }
    runeStudGeo.dispose();

    for (const [idx, ang] of [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75].entries()) {
        const riv = makeMesh(`flail_orb_rivet_${idx + 1}`, rivetGeo, matSteel);
        riv.position.set(Math.cos(ang) * L.rHead * 1.01, 0, Math.sin(ang) * L.rHead * 1.01);
        flailHeadPivot.add(riv);
    }
    rivetGeo.dispose();

    if (roleProfile.enableTasselOrPlume !== false) {
        const pomRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pomRing = makeMesh('flail_pommel_ring', pomRingGeo, matGold);
        pomRing.position.set(0, gripRes.pommelBottomY - 0.010 * S, 0);
        animGroup.add(pomRing);
        pomRingGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('flail_pommel_tassel', [
            [0, 0, 0], [0.008 * S, -0.068 * S, -0.010 * S], [0.014 * S, -0.140 * S, -0.016 * S]
        ], [0.015 * S, 0.023 * S, 0.008 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', flailHeadPivot, [0, -L.rHead, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });

    addAutoCollider(shaftGroup, { name: 'col_flail_shaft', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addAutoCollider(flailHeadPivot, { name: 'col_flail_head', type: 'sphere', parentNode: flailHeadPivot, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}