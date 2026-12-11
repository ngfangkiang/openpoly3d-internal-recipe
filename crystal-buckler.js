// Asset: crystal_buckler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi octagonal crystal buckler with faceted arcane dome, core_pivot gem,
// radial ribs, rear grip/cushion/straps, and optional crystal crown, rim flanges & skinned tassel.

export const meta = {
    id: 'crystal_buckler',
    name: 'Crystal Buckler',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'energy_core', 'arcane_ward'],
    sceneTags: ['shield', 'buckler', 'crystal', 'arcane', 'fantasy', 'paladin', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucklerRadius: { type: 'number', group: 'proportion', default: 0.28, min: 0.22, max: 0.36, step: 0.02 },
        crystalCrown: { type: 'boolean', group: 'structure', default: true },
        hasRimSpikes: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Prismatic Aegis',
            values: { rarity: 'legendary', accentColor: '', bucklerRadius: 0.28, crystalCrown: true, hasRimSpikes: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Apprentice Buckler',
            values: { rarity: 'rare', accentColor: '', bucklerRadius: 0.22, crystalCrown: false, hasRimSpikes: false, nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Sovereign Crystal Ward',
            values: { rarity: 'legendary', accentColor: '', bucklerRadius: 0.36, crystalCrown: true, hasRimSpikes: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Astral Nightward',
            values: { rarity: 'epic', accentColor: '#00E5FF', bucklerRadius: 0.30, crystalCrown: true, hasRimSpikes: false, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Solar Bulwark',
            values: { rarity: 'epic', accentColor: '#FF9E2C', bucklerRadius: 0.26, crystalCrown: false, hasRimSpikes: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['crystal_runeblade', 'arcane_mage_staff', 'prism_kite_shield', 'crystalline_spell_tome'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, buildSculptedWeaponGrip,
        makeBeveledExtrude, makeLatheProfile, makeRoundedBox, makeTaperedTube,
        makeFaceted, makeSkinnedTube, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucklerRadius = clamp(options.bucklerRadius, 0.22, 0.36, 0.28);
    const crystalCrown = options.crystalCrown !== undefined ? Boolean(options.crystalCrown) : true;
    const hasRimSpikes = options.hasRimSpikes !== undefined ? Boolean(options.hasRimSpikes) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bucklerRadius, crystalCrown, hasRimSpikes, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        rare: { crystal: '#6EC8F5', frame: '#B8C4D0', darkMetal: '#3A414A', leather: '#5A3A22', cloth: '#2F6FD6', glow: '#00E5FF' },
        epic: { crystal: '#9A6DF2', frame: '#8A76B5', darkMetal: '#2A2E3A', leather: '#472E3B', cloth: '#6B3FA0', glow: '#D47BFF' },
        legendary: { crystal: '#59D6EC', frame: '#D4A24C', darkMetal: '#323844', leather: '#5A3A22', cloth: '#C93B4B', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBuckler = bucklerRadius * S;
    const L = strictLayout({
        S,
        rBuckler,
        rDish: rBuckler * 0.93,
        rCrystal: rBuckler * 0.84,
        rBoss: rBuckler * 0.27,
        rGrip: 0.021 * S,
        gripLen: 0.185 * S,
        dishD: 0.028 * S,
        dishZ: 0.078 * S,
        bezelD: 0.036 * S,
        bezelZ: 0.094 * S,
        domeH: 0.068 * S,
        domeZ: 0.088 * S,
        cushionD: 0.024 * S,
        cushionZ: 0.056 * S,
        coreZ: 0.158 * S,
        frontApexZ: 0.212 * S,
        rRivet: 0.011 * S
    });

    const matCrystal = makeMat('mat_buckler_crystal', 'primary_surface', {
        color: pal.crystal, roughness: 0.14, metalness: 0.14,
        clearcoat: 0.65, clearcoatRoughness: 0.12, hdrClearcoat: 0.85,
        aoMode: 'cool', aoBottom: 0.84, aoTop: 1.04
    });
    const matFrame = makeMat('mat_buckler_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matDarkMetal = makeMat('mat_buckler_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_buckler_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_buckler_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGem = makeMat('mat_buckler_gem', 'emissive_core', {
        color: glowHex, roughness: 0.08, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_buckler_crystal) matByName.mat_buckler_crystal.color.set(p.crystal);
        if (matByName.mat_buckler_frame) matByName.mat_buckler_frame.color.set(p.frame);
        if (matByName.mat_buckler_dark_metal) matByName.mat_buckler_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_buckler_leather) matByName.mat_buckler_leather.color.set(p.leather);
        if (matByName.mat_buckler_cloth) matByName.mat_buckler_cloth.color.set(p.cloth);
        if (matByName.mat_buckler_gem) {
            matByName.mat_buckler_gem.color.set(g);
            setDayEmissive(matByName.mat_buckler_gem, g, 0.35);
            setNightEmissive(matByName.mat_buckler_gem, g, 1.45);
        }
    });

    const makeOctPts = (radius, cw = false) => {
        const pts = [];
        for (let i = 0; i < 8; i++) {
            const idx = cw ? (7 - i) : i;
            const ang = (idx / 8) * Math.PI * 2 + Math.PI / 8;
            pts.push([Math.cos(ang) * radius, Math.sin(ang) * radius]);
        }
        return pts;
    };

    const dishGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rDish, false), L.dishD, 0.008 * S, {
        axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
    }), 0.10);
    const dishMesh = markNamedPart(makeMesh('buckler_back_dish', dishGeo, matDarkMetal));
    dishMesh.position.set(0, 0, L.dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rBuckler, false), L.bezelD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2,
        holes: [makeOctPts(L.rCrystal * 0.88, true)]
    }), 0.15);
    const bezelMesh = markNamedPart(makeMesh('buckler_outer_bezel', bezelGeo, matFrame));
    bezelMesh.position.set(0, 0, L.bezelZ);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const domeRaw = makeLatheProfile([
        [0, 0],
        [L.rCrystal * 0.96, 0],
        [L.rCrystal * 0.91, L.domeH * 0.34],
        [L.rCrystal * 0.58, L.domeH * 0.78],
        [L.rBoss * 1.06, L.domeH],
        [0, L.domeH]
    ], 8);
    const domeGeo = bakeConvexEdgeHighlight(makeFaceted(domeRaw), 0.16);
    const domeMesh = markNamedPart(makeMesh('buckler_front_crystal_plate', domeGeo, matCrystal));
    domeMesh.rotation.set(Math.PI * 0.5, Math.PI / 8, 0);
    domeMesh.position.set(0, 0, L.domeZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBoss * 0.68, 0],
        [L.rBoss * 1.18, 0],
        [L.rBoss * 1.12, 0.022 * S],
        [L.rBoss * 0.82, 0.028 * S],
        [L.rBoss * 0.64, 0.014 * S],
        [L.rBoss * 0.68, 0]
    ], 12), 0.14);
    const collarMesh = markNamedPart(makeMesh('buckler_inner_collar', collarGeo, matFrame));
    collarMesh.rotation.set(Math.PI * 0.5, 0, 0);
    collarMesh.position.set(0, 0, L.domeZ + L.domeH - 0.012 * S);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const ribLen = L.rBuckler - L.rBoss * 0.85;
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribLen, 0.028 * S, 0.026 * S, 0.008 * S, 2, 2.4), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const rMid = L.rBoss * 0.92 + ribLen * 0.48;
        const rib = makeMesh(`buckler_rib_${i}`, ribGeo, matFrame);
        rib.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, L.bezelZ + 0.018 * S);
        rib.rotation.set(0, 0, ang);
        animGroup.add(rib);
    }
    ribGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    rivetGeo.scale(1, 1, 0.65);
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const rPos = L.rBuckler * 0.90;
        const riv = makeMesh(`buckler_rivet_${i}`, rivetGeo, matDarkMetal);
        riv.position.set(Math.cos(ang) * rPos, Math.sin(ang) * rPos, L.bezelZ + L.bezelD * 0.50);
        animGroup.add(riv);
    }
    rivetGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), 0.14);
    studGeo.scale(1.0, 1.35, 0.55);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const rStud = L.rCrystal * 0.62;
        const stud = makeMesh(`buckler_rune_stud_${i}`, studGeo, matGem, false);
        stud.position.set(Math.cos(ang) * rStud, Math.sin(ang) * rStud, L.domeZ + L.domeH * 0.68);
        stud.rotation.set(0, 0, ang);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const plaqueW = 0.088 * S;
    const plaqueH = 0.064 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.009 * S, 2, 2.5), 0.12);
    const crestPlaque = markNamedPart(makeMesh('buckler_crest_plaque', plaqueGeo, matDarkMetal));
    crestPlaque.position.set(0, L.rBuckler * 0.84, L.bezelZ + L.bezelD * 0.44);
    animGroup.add(crestPlaque);
    plaqueGeo.dispose();

    const crestMat = makeCanvasDecal('mat_buckler_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = pal.darkMetal;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.frame;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.16);
        ctx2d.lineTo(w * 0.72, h * 0.5);
        ctx2d.lineTo(w * 0.5, h * 0.84);
        ctx2d.lineTo(w * 0.28, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = '#FFFFFF';
        ctx2d.lineWidth = 6;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.26);
        ctx2d.lineTo(w * 0.5, h * 0.74);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.26, metalness: 0.34, transparent: false });
    mountSurfaceDecal('buckler_crest_decal', crestPlaque, crestMat, [plaqueW * 0.80, plaqueH * 0.78], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.coreZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.62, 0)), 0.16);
    coreGeo.scale(0.88, 1.05, 1.18);
    corePivot.add(makeMesh('buckler_core_crystal', coreGeo, matGem, false));
    coreGeo.dispose();

    const subShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.30, 0)), 0.14);
    subShardGeo.scale(0.62, 1.32, 0.72);
    const shardA = makeMesh('buckler_core_shard_a', subShardGeo, matCrystal);
    shardA.position.set(L.rBoss * 0.34, L.rBoss * 0.22, -0.008 * S);
    shardA.rotation.set(0.18, 0.12, -0.46);
    corePivot.add(shardA);
    const shardB = makeMesh('buckler_core_shard_b', subShardGeo, matCrystal);
    shardB.position.set(-L.rBoss * 0.30, -L.rBoss * 0.26, -0.006 * S);
    shardB.rotation.set(-0.15, -0.14, 0.52);
    corePivot.add(shardB);
    subShardGeo.dispose();

    const gripRes = buildSculptedWeaponGrip({ grip: matLeather, metal: matFrame, gem: matGem }, {
        scale: S, length: L.gripLen, radius: L.rGrip, wrapStyle: 'leather_spiral', name: 'buckler_grip'
    });
    animGroup.add(markNamedPart(gripRes.group));

    for (const sy of [-1, 1]) {
        const brkGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, sy * (L.gripLen * 0.42), 0],
            [0, sy * (L.gripLen * 0.50), L.dishZ * 0.46],
            [0, sy * (L.gripLen * 0.66), L.dishZ + 0.008 * S]
        ], [0.015 * S, 0.016 * S, 0.019 * S], 10, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] }), 0.10);
        animGroup.add(makeMesh(`buckler_grip_bracket_${sy > 0 ? 'top' : 'bot'}`, brkGeo, matFrame));
        brkGeo.dispose();
    }

    const cushionGeo = makeRoundedBox(L.rDish * 0.72, L.rDish * 0.88, L.cushionD, 0.010 * S, 2, 2.5);
    const cushionMesh = markNamedPart(makeMesh('buckler_rear_cushion', cushionGeo, matCloth));
    cushionMesh.position.set(0, 0, L.cushionZ);
    animGroup.add(cushionMesh);
    cushionGeo.dispose();

    const braceHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDish * 1.46, 0.030 * S, 0.018 * S, 0.006 * S, 2, 2.4), 0.10);
    const braceH = makeMesh('buckler_rear_brace_h', braceHGeo, matFrame);
    braceH.position.set(0, 0, L.dishZ - L.dishD * 0.44);
    animGroup.add(braceH);
    braceHGeo.dispose();

    const braceVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.rDish * 1.46, 0.016 * S, 0.006 * S, 2, 2.4), 0.10);
    const braceV = makeMesh('buckler_rear_brace_v', braceVGeo, matFrame);
    braceV.position.set(0, 0, L.dishZ - L.dishD * 0.34);
    animGroup.add(braceV);
    braceVGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4), 0.12);
    for (const sx of [-1, 1]) {
        const tag = sx > 0 ? 'l' : 'r';
        const strapGeo = makeTaperedTube([
            [sx * L.rDish * 0.56, 0.058 * S, L.dishZ - 0.006 * S],
            [sx * L.rDish * 0.46, 0.0, L.cushionZ - 0.026 * S],
            [sx * L.rDish * 0.56, -0.058 * S, L.dishZ - 0.006 * S]
        ], [0.016 * S, 0.018 * S, 0.016 * S], 10, 8, { profile: 'strap', aspect: 0.34, normalHint: [0, 0, -1] });
        animGroup.add(makeMesh(`buckler_rear_strap_${tag}`, strapGeo, matLeather));
        strapGeo.dispose();

        const buckle = makeMesh(`buckler_buckle_${tag}`, buckleGeo, matFrame);
        buckle.position.set(sx * L.rDish * 0.47, 0.0, L.cushionZ - 0.028 * S);
        animGroup.add(buckle);
    }
    buckleGeo.dispose();

    if (crystalCrown) {
        const shardLen = 0.088 * S;
        const shardRaw = makeLatheProfile([
            [0, 0],
            [0.024 * S, 0],
            [0.028 * S, shardLen * 0.45],
            [0.016 * S, shardLen * 0.78],
            [0, shardLen]
        ], 6);
        const crownShardGeo = bakeConvexEdgeHighlight(makeFaceted(shardRaw), 0.16);
        const crownAngles = [0.42, 1.05, 2.09, 2.72, 3.68, 5.75];
        for (let i = 0; i < crownAngles.length; i++) {
            const ang = crownAngles[i];
            const jitter = (rand() - 0.5) * 0.06;
            const shard = makeMesh(`buckler_crown_shard_${i}`, crownShardGeo, i % 2 === 0 ? matCrystal : matGem, i % 2 === 0);
            const rBase = L.rBuckler * 0.90;
            shard.position.set(Math.cos(ang) * rBase, Math.sin(ang) * rBase, L.bezelZ + 0.006 * S);
            shard.rotation.set(0.18 + jitter, 0, ang - Math.PI * 0.5 + jitter);
            const sc = i % 3 === 0 ? 1.12 : 0.88;
            shard.scale.set(sc, sc, sc);
            animGroup.add(shard);
        }
        crownShardGeo.dispose();

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, 0, L.coreZ - 0.006 * S], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: 10, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const wardRingGeo = new THREE.TorusGeometry(L.rBoss * 1.18, 0.007 * S, 6, 24);
        const wardRing = makeMesh('buckler_ward_ring', wardRingGeo, matGem, false);
        wardRing.userData.allowFloat = true;
        ringPivot.add(wardRing);
        wardRingGeo.dispose();
    }

    if (hasRimSpikes) {
        const flW = 0.036 * S;
        const flH = 0.068 * S;
        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-flW, 0], [flW, 0], [flW * 0.62, flH * 0.62], [0, flH], [-flW * 0.62, flH * 0.62]
        ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }), 0.14);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const flange = makeMesh(`buckler_rim_flange_${i}`, flangeGeo, matFrame);
            const rAnchor = L.rBuckler * 0.88;
            flange.position.set(Math.cos(ang) * rAnchor, Math.sin(ang) * rAnchor, L.bezelZ);
            flange.rotation.set(0, 0, ang - Math.PI * 0.5);
            animGroup.add(flange);
        }
        flangeGeo.dispose();

        const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
        const bottomRing = makeMesh('buckler_tassel_ring', ringGeo, matFrame);
        bottomRing.position.set(0, -L.rBuckler - 0.010 * S, L.dishZ);
        animGroup.add(bottomRing);
        ringGeo.dispose();

        if (roleProfile.enableTasselOrPlume || rarity !== 'rare') {
            const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.rBuckler - 0.016 * S, L.dishZ], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-45, 45], z: [-45, 45] }
            }));
            const tassel = makeSkinnedTube('buckler_tassel', [
                [0, 0, 0],
                [0.010 * S, -0.068 * S, -0.008 * S],
                [0.016 * S, -0.142 * S, -0.014 * S]
            ], [0.014 * S, 0.024 * S, 0.008 * S], matCloth, {
                boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.22
            });
            for (const b of tassel.bones) {
                registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
            }
        }
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.frontApexZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}