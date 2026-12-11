// Asset: golden_morningstar | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Golden Paladin Morningstar — 5-layer vinyl_chibi hero melee weapon with solar core cage & faceted spikes.
export const meta = {
    id: 'golden_morningstar',
    name: 'Golden Morningstar',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.58, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_melee', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'morningstar', 'mace', 'paladin', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftLength: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.74, step: 0.06 },
        headRadius: { type: 'number', group: 'proportion', default: 0.145, min: 0.115, max: 0.18, step: 0.015 },
        hasWingedCollar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Solar Paladin Morningstar', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.58, headRadius: 0.145, hasWingedCollar: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Spiked Mace', values: { rarity: 'rare', accentColor: '', shaftLength: 0.44, headRadius: 0.115, hasWingedCollar: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand Sunbreaker', values: { rarity: 'legendary', accentColor: '', shaftLength: 0.74, headRadius: 0.18, hasWingedCollar: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Astral Nightstar', values: { rarity: 'epic', accentColor: '#00E5FF', shaftLength: 0.62, headRadius: 0.15, hasWingedCollar: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Iron Flailhead', values: { rarity: 'epic', accentColor: '#FF9E2C', shaftLength: 0.52, headRadius: 0.17, hasWingedCollar: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['aegis_kite_shield', 'paladin_warhammer', 'golden_aegis_greatsword', 'sunforged_lantern_shield'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeLatheProfile, makeBeveledExtrude, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftLength = clamp(options.shaftLength, 0.44, 0.74, 0.58);
    const headRadius = clamp(options.headRadius, 0.115, 0.18, 0.145);
    const hasWingedCollar = options.hasWingedCollar !== undefined ? Boolean(options.hasWingedCollar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, shaftLength, headRadius, hasWingedCollar, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { gold: '#A4B2C2', steel: '#D0DCE8', core: '#2E3440', wood: '#6E4726', grip: '#4A3222', tassel: '#2F6FD6', glow: '#2F81F7' },
        epic: { gold: '#C8A860', steel: '#C2CCE0', core: '#282436', wood: '#4D3244', grip: '#3A2838', tassel: '#A371F7', glow: '#A371F7' },
        legendary: { gold: '#D8A648', steel: '#DCE4EC', core: '#2C313A', wood: '#6E4726', grip: '#5A3A22', tassel: '#C93B4B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        gripLen: 0.25 * S,
        rGrip: 0.024 * S,
        shaftLen: shaftLength * S,
        rShaftBot: 0.022 * S,
        rShaftTop: 0.030 * S,
        bolsterW: 0.096 * S,
        bolsterH: 0.082 * S,
        cageH: 0.105 * S,
        rHead: headRadius * S,
        rSpikeBase: headRadius * 0.27 * S,
        spikeLen: headRadius * 0.76 * S,
        finialLen: headRadius * 1.18 * S,
        rCoreGem: 0.036 * S
    });

    const matGold = makeMat('mat_wpn_gold', 'metal_hardware', { color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92 });
    const matSteel = makeMat('mat_wpn_steel', 'metal_hardware', { color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92 });
    const matCore = makeMat('mat_wpn_core', 'metal_hardware', { color: pal.core, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.80 });
    const matWood = makeMat('mat_wpn_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matGrip = makeMat('mat_wpn_grip', 'secondary_trim', { color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matTassel = makeMat('mat_wpn_tassel', 'cloth_accent', { color: pal.tassel, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matGem = makeMat('mat_wpn_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wpn_gold) matByName.mat_wpn_gold.color.set(p.gold);
        if (matByName.mat_wpn_steel) matByName.mat_wpn_steel.color.set(p.steel);
        if (matByName.mat_wpn_core) matByName.mat_wpn_core.color.set(p.core);
        if (matByName.mat_wpn_wood) matByName.mat_wpn_wood.color.set(p.wood);
        if (matByName.mat_wpn_grip) matByName.mat_wpn_grip.color.set(p.grip);
        if (matByName.mat_wpn_tassel) matByName.mat_wpn_tassel.color.set(p.tassel);
        if (matByName.mat_wpn_gem) {
            matByName.mat_wpn_gem.color.set(g);
            setDayEmissive(matByName.mat_wpn_gem, g, 0.35);
            setNightEmissive(matByName.mat_wpn_gem, g, 1.45);
        }
    });

    // Layer 4: Ergonomic wrapped grip centered at [0, 0, 0]
    const gripRes = buildSculptedWeaponGrip({ grip: matGrip, metal: matGold, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'morningstar_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    // Handguard collar disc above grip
    const guardY = gripRes.topY + 0.014 * S;
    const guardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rGrip * 1.15, 0], [L.rGrip * 2.15, 0.012 * S],
        [L.rGrip * 2.25, 0.024 * S], [L.rGrip * 1.45, 0.042 * S], [0, 0.042 * S]
    ], 14), 0.12);
    const guardCollar = markNamedPart(makeMesh('weapon_handguard_collar', guardGeo, matGold));
    guardCollar.position.set(0, guardY - 0.010 * S, 0);
    animGroup.add(guardCollar);
    guardGeo.dispose();

    // Layer 1: Tapered hardwood shaft + metallic reinforcing ferrules & langets
    const shaftStartY = guardY + 0.020 * S;
    const shaftEndY = shaftStartY + L.shaftLen;
    const shaftGeo = makeLatheProfile([
        [0, 0], [L.rShaftBot, 0], [L.rShaftBot * 1.04, L.shaftLen * 0.25],
        [L.rShaftBot * 1.12, L.shaftLen * 0.55], [L.rShaftTop, L.shaftLen], [0, L.shaftLen]
    ], 12);
    const shaftMesh = markNamedPart(makeMesh('weapon_shaft', shaftGeo, matWood));
    shaftMesh.position.set(0, shaftStartY, 0);
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rShaftTop * 1.24, 0], [L.rShaftTop * 1.32, 0.016 * S],
        [L.rShaftTop * 1.24, 0.032 * S], [0, 0.032 * S]
    ], 12), 0.12);
    for (const [idx, frac] of [0.34, 0.68].entries()) {
        const ring = makeMesh(`shaft_ferrule_${idx + 1}`, ferruleGeo, matGold);
        ring.position.set(0, shaftStartY + L.shaftLen * frac, 0);
        animGroup.add(ring);
    }
    ferruleGeo.dispose();

    const langetLen = L.shaftLen * 0.42;
    const langetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, langetLen, 0.022 * S, 0.004 * S, 2, 2.4), 0.10);
    for (const sx of [-1, 1]) {
        const langet = makeMesh(`shaft_langet_${sx > 0 ? 'l' : 'r'}`, langetGeo, matCore);
        langet.position.set(sx * (L.rShaftTop * 0.96), shaftEndY - langetLen * 0.46, 0);
        animGroup.add(langet);
    }
    langetGeo.dispose();

    // Layer 3: Sculpted neck bolster & heraldic crest plaques
    const bolsterY = shaftEndY + L.bolsterH * 0.36;
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bolsterW, L.bolsterH, L.bolsterW, 0.014 * S, 2, 2.45, 1.18), 0.14);
    const bolsterMesh = markNamedPart(makeMesh('weapon_neck_bolster', bolsterGeo, matGold));
    bolsterMesh.position.set(0, bolsterY, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const crestMat = makeCanvasDecal('mat_wpn_sun_crest', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.core;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.gold;
        ctx2d.lineWidth = 12;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.34, h * 0.5 + Math.sin(a) * h * 0.34);
            ctx2d.lineTo(w * 0.5 + Math.cos(a + 0.28) * w * 0.14, h * 0.5 + Math.sin(a + 0.28) * h * 0.14);
            ctx2d.lineTo(w * 0.5 + Math.cos(a - 0.28) * w * 0.14, h * 0.5 + Math.sin(a - 0.28) * h * 0.14);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.15, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.32, clipCircle: true });
    mountSurfaceDecal('weapon_bolster_crest_l', bolsterMesh, crestMat, [L.bolsterH * 0.72, L.bolsterH * 0.72], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('weapon_bolster_crest_r', bolsterMesh, crestMat, [L.bolsterH * 0.72, L.bolsterH * 0.72], {
        face: '-x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Optional winged paladin collar flanges
    if (hasWingedCollar) {
        const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0.015 * S, -0.025 * S], [0.095 * S, -0.012 * S], [0.132 * S, 0.045 * S],
            [0.098 * S, 0.072 * S], [0.048 * S, 0.048 * S], [0.015 * S, 0.032 * S]
        ], 0.028 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }), 0.14);
        for (const sz of [1, -1]) {
            const wing = markNamedPart(makeMesh(`collar_wing_${sz > 0 ? 'f' : 'b'}`, wingGeo, matGold));
            wing.position.set(0, bolsterY + 0.010 * S, 0);
            if (sz < 0) wing.rotation.y = Math.PI;
            animGroup.add(wing);
        }
        wingGeo.dispose();
    }

    // Layer 5A: Open Solar Lantern Cage bridging bolster to morningstar orb + core_pivot energy gem
    const cageBotY = bolsterY + L.bolsterH * 0.36;
    const cageMidY = cageBotY + L.cageH * 0.52;
    const headCenterY = cageBotY + L.cageH + L.rHead * 0.86;
    const rCage = L.bolsterW * 0.56;

    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const c = Math.cos(a);
        const s = Math.sin(a);
        const ribGeo = makeTaperedTube([
            [c * rCage * 0.62, cageBotY - 0.018 * S, s * rCage * 0.62],
            [c * rCage * 1.18, cageMidY, s * rCage * 1.18],
            [c * L.rHead * 0.58, headCenterY - L.rHead * 0.68, s * L.rHead * 0.58]
        ], [0.015 * S, 0.019 * S, 0.016 * S], 10, 6, { profile: 'd_trim', normalHint: [c, 0, s] });
        animGroup.add(makeMesh(`lantern_rib_${i + 1}`, ribGeo, matGold));
        ribGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, cageMidY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCoreGem, 0)), 0.14);
    corePivot.add(makeMesh('weapon_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    // Layer 2: Multi-tiered faceted Golden Morningstar Orb
    const innerCoreGeo = new THREE.SphereGeometry(L.rHead * 0.87, 14, 10);
    const innerCore = markNamedPart(makeMesh('morningstar_inner_core', innerCoreGeo, matCore));
    innerCore.position.set(0, headCenterY, 0);
    animGroup.add(innerCore);
    innerCoreGeo.dispose();

    const domePts = [
        [0, 0.018 * S],
        [L.rHead * 0.99, 0.018 * S],
        [L.rHead * 1.02, 0.042 * S],
        [L.rHead * 0.96, L.rHead * 0.42],
        [L.rHead * 0.78, L.rHead * 0.72],
        [L.rHead * 0.46, L.rHead * 0.92],
        [0, L.rHead * 0.99]
    ];
    const upperDomeGeo = bakeConvexEdgeHighlight(makeLatheProfile(domePts, 16), 0.14);
    const upperDome = markNamedPart(makeMesh('morningstar_dome_top', upperDomeGeo, matGold));
    upperDome.position.set(0, headCenterY, 0);
    animGroup.add(upperDome);

    const lowerDome = markNamedPart(makeMesh('morningstar_dome_bot', upperDomeGeo, matGold));
    lowerDome.position.set(0, headCenterY, 0);
    lowerDome.rotation.x = Math.PI;
    animGroup.add(lowerDome);
    upperDomeGeo.dispose();

    // Equatorial dark-iron collar & gilded crown ribs
    const eqBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.026 * S], [L.rHead * 1.04, -0.026 * S], [L.rHead * 1.08, 0],
        [L.rHead * 1.04, 0.026 * S], [0, 0.026 * S]
    ], 16), 0.12);
    const eqBand = makeMesh('morningstar_equator_band', eqBandGeo, matCore);
    eqBand.position.set(0, headCenterY, 0);
    animGroup.add(eqBand);
    eqBandGeo.dispose();

    // Meridian gilded armor straps & chunky rivets
    const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    if (hasWingedCollar) {
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            const c = Math.cos(a);
            const s = Math.sin(a);
            const strapPts = [];
            for (let k = -3; k <= 3; k++) {
                const el = (k / 3) * (Math.PI * 0.42);
                const rStrap = L.rHead * 1.02;
                strapPts.push([c * Math.cos(el) * rStrap, headCenterY + Math.sin(el) * rStrap, s * Math.cos(el) * rStrap]);
            }
            const strapGeo = makeTaperedTube(strapPts, 0.014 * S, 10, 6, { profile: 'strap', normalHint: [c, 0, s] });
            animGroup.add(makeMesh(`orb_meridian_strap_${i + 1}`, strapGeo, matGold));
            strapGeo.dispose();
        }
    }
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI * 0.125;
        const riv = makeMesh(`orb_rivet_${i + 1}`, rivetGeo, matSteel);
        riv.position.set(Math.cos(a) * L.rHead * 1.01, headCenterY + 0.044 * S, Math.sin(a) * L.rHead * 1.01);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    // Localized equatorial rune gems (<= 10% accent area)
    if (roleProfile.enableEnergyCore) {
        const eqGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), 0.10);
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            const gMesh = makeMesh(`orb_rune_gem_${i + 1}`, eqGemGeo, matGem, false);
            gMesh.position.set(Math.cos(a) * L.rHead * 1.06, headCenterY, Math.sin(a) * L.rHead * 1.06);
            animGroup.add(gMesh);
        }
        eqGemGeo.dispose();
    }

    // Faceted pyramidal morningstar spikes + seated collar washers
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.022 * S],
        [L.rSpikeBase * 1.12, -0.022 * S],
        [L.rSpikeBase * 1.12, 0.012 * S],
        [L.rSpikeBase * 0.92, 0.022 * S],
        [L.rSpikeBase * 0.26, L.spikeLen * 0.86],
        [0, L.spikeLen]
    ], 6)), 0.16);
    const washerGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.014 * S], [L.rSpikeBase * 1.38, -0.014 * S],
        [L.rSpikeBase * 1.24, 0.016 * S], [0, 0.016 * S]
    ], 6)), 0.12);

    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const spikeSpecs = [];
    for (let i = 0; i < 6; i++) {
        const az = (i / 6) * Math.PI * 2;
        spikeSpecs.push({ name: `spike_eq_${i + 1}`, az, el: 0 });
    }
    for (let i = 0; i < 4; i++) {
        const az = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        spikeSpecs.push({ name: `spike_top_${i + 1}`, az, el: Math.PI * 0.26 });
    }
    if (hasWingedCollar) {
        for (let i = 0; i < 4; i++) {
            const az = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
            spikeSpecs.push({ name: `spike_bot_${i + 1}`, az, el: -Math.PI * 0.23 });
        }
    }

    for (const sp of spikeSpecs) {
        const cosEl = Math.cos(sp.el);
        dirVec.set(Math.cos(sp.az) * cosEl, Math.sin(sp.el), Math.sin(sp.az) * cosEl).normalize();
        const seatR = L.rHead * 0.94;
        const px = dirVec.x * seatR;
        const py = headCenterY + dirVec.y * seatR;
        const pz = dirVec.z * seatR;

        const spikeMesh = makeMesh(sp.name, spikeGeo, matSteel);
        spikeMesh.position.set(px, py, pz);
        spikeMesh.quaternion.setFromUnitVectors(upVec, dirVec);
        animGroup.add(spikeMesh);

        const washerMesh = makeMesh(`${sp.name}_collar`, washerGeo, matGold);
        washerMesh.position.set(px, py, pz);
        washerMesh.quaternion.setFromUnitVectors(upVec, dirVec);
        animGroup.add(washerMesh);
    }
    spikeGeo.dispose();
    washerGeo.dispose();

    // Hero crown finial spike pointing strictly +Y
    const finialBaseY = headCenterY + L.rHead * 0.90;
    const crownBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.015 * S], [L.rSpikeBase * 1.75, -0.015 * S],
        [L.rSpikeBase * 1.55, 0.022 * S], [L.rSpikeBase * 1.15, 0.042 * S], [0, 0.042 * S]
    ], 8), 0.14);
    const crownBase = markNamedPart(makeMesh('morningstar_crown_base', crownBaseGeo, matGold));
    crownBase.position.set(0, finialBaseY, 0);
    animGroup.add(crownBase);
    crownBaseGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [L.rSpikeBase * 1.18, 0], [L.rSpikeBase * 0.96, L.finialLen * 0.24],
        [L.rSpikeBase * 0.24, L.finialLen * 0.88], [0, L.finialLen]
    ], 6)), 0.18);
    const finialMesh = markNamedPart(makeMesh('morningstar_crown_finial', finialGeo, matSteel));
    finialMesh.position.set(0, finialBaseY + 0.028 * S, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    const tipY = finialBaseY + 0.028 * S + L.finialLen;

    // Layer 5B: Skinned pommel tassel (when winged collar structure is active)
    if (hasWingedCollar) {
        const ringGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 6, 12);
        const pommelRing = makeMesh('weapon_pommel_ring', ringGeo, matGold);
        pommelRing.position.set(0, gripRes.pommelBottomY - 0.011 * S, 0);
        animGroup.add(pommelRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, gripRes.pommelBottomY - 0.016 * S, 0], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('weapon_tassel', [
            [0, 0, 0], [0.007 * S, -0.068 * S, -0.009 * S], [0.013 * S, -0.140 * S, -0.015 * S]
        ], [0.015 * S, 0.022 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }
    }

    // Standard handheld_weapon sockets & analytical colliders
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('grip_offhand', animGroup, [0, -0.085 * S, 0], [0, 0, 0], { provides: 'weapon_melee' });
    addSocket('tip_fx', animGroup, [0, tipY, 0], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_weapon_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'equipment' });
    addCollider({ name: 'col_morningstar_head', type: 'sphere', parentNode: animGroup, center: [0, headCenterY, 0], radius: L.rHead + L.spikeLen * 0.85, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}