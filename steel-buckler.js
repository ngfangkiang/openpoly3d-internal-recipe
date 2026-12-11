// Asset: steel_buckler | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl_chibi forged steel buckler with fluted ribs, modular boss/rim hardware, and full -Z grip/strap anatomy.
// Pivot: grip-center [0, 0, 0] along Y | Shield face: +Z | Rear grip & straps: -Z.

export const meta = {
    id: 'steel_buckler',
    name: 'Steel Buckler',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_shield', 'parry_buckler', 'energy_core'],
    sceneTags: ['weapon', 'shield', 'buckler', 'steel', 'knight', 'paladin', 'medieval', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'rare', options: ['common', 'rare', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bucklerRadius: { type: 'number', group: 'proportion', default: 0.24, min: 0.19, max: 0.30, step: 0.02 },
        rimStyle: { type: 'select', group: 'structure', default: 'riveted', options: ['rolled', 'riveted', 'spiked'] },
        hasBossSpike: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Steel Buckler', values: { rarity: 'rare', accentColor: '', bucklerRadius: 0.24, rimStyle: 'riveted', hasBossSpike: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Squire Iron Targe', values: { rarity: 'common', accentColor: '', bucklerRadius: 0.19, rimStyle: 'rolled', hasBossSpike: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Aegis Spiked Buckler', values: { rarity: 'legendary', accentColor: '', bucklerRadius: 0.30, rimStyle: 'spiked', hasBossSpike: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Runic Ward Buckler', values: { rarity: 'legendary', accentColor: '#00E5FF', bucklerRadius: 0.26, rimStyle: 'riveted', hasBossSpike: false, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Duelist Parry Buckler', values: { rarity: 'rare', accentColor: '#FF9E2C', bucklerRadius: 0.24, rimStyle: 'spiked', hasBossSpike: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_aegis_greatsword', 'knight_short_sword', 'iron_kite_shield', 'paladin_arming_mace'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeLatheProfile, makeBeveledExtrude,
        makeRoundedBox, makeTaperedTube, makeFaceted, makeSkinnedTube,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'legendary'], 'rare');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bucklerRadius = clamp(options.bucklerRadius, 0.19, 0.30, 0.24);
    const rimStyle = pick(options.rimStyle, ['rolled', 'riveted', 'spiked'], 'riveted');
    const hasBossSpike = options.hasBossSpike !== undefined ? Boolean(options.hasBossSpike) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ rarity, accentColor, bucklerRadius, rimStyle, hasBossSpike, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, rarity });

    const PALETTES = {
        common: { steel: '#9AA6B4', trim: '#5B6470', iron: '#343A42', leather: '#5A3A22', grip: '#442A18', glow: '#FF9E2C' },
        rare: { steel: '#C2CEDB', trim: '#D4A24C', iron: '#3A414A', leather: '#5E3824', grip: '#46281A', glow: '#2F81F7' },
        legendary: { steel: '#DCE5EE', trim: '#E0B052', iron: '#2C323B', leather: '#6A2E34', grip: '#4A2226', glow: '#00E5FF' }
    };
    const pal = PALETTES[rarity] || PALETTES.rare;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBuckler = bucklerRadius * S;
    const rBoss = Math.max(0.068 * S, rBuckler * 0.31);
    const bossTipZ = 0.142 * S;
    const L = strictLayout({
        S,
        rBuckler,
        rBoss,
        rGrip: 0.020 * S,
        gripLen: 0.140 * S,
        dishCenterBackZ: 0.044 * S,
        dishCenterFrontZ: 0.072 * S,
        dishRimBackZ: 0.018 * S,
        dishRimFrontZ: 0.046 * S,
        rimOuterR: rBuckler + 0.012 * S,
        rimInnerR: rBuckler - 0.024 * S,
        rimDepth: 0.044 * S,
        rimCenterZ: 0.034 * S,
        bossTipZ,
        tipFxZ: hasBossSpike ? bossTipZ + 0.070 * S : bossTipZ + 0.026 * S
    });

    const matSteel = makeMat('mat_bkl_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        microKind: 'metal', weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_bkl_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matIron = makeMat('mat_bkl_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.40, metalness: 0.50, hdrMetalness: 0.82
    });
    const matLeather = makeMat('mat_bkl_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matGrip = makeMat('mat_bkl_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matGem = makeMat('mat_bkl_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.rare;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bkl_steel) matByName.mat_bkl_steel.color.set(p.steel);
        if (matByName.mat_bkl_trim) matByName.mat_bkl_trim.color.set(p.trim);
        if (matByName.mat_bkl_iron) matByName.mat_bkl_iron.color.set(p.iron);
        if (matByName.mat_bkl_leather) matByName.mat_bkl_leather.color.set(p.leather);
        if (matByName.mat_bkl_grip) matByName.mat_bkl_grip.color.set(p.grip);
        if (matByName.mat_bkl_gem) {
            matByName.mat_bkl_gem.color.set(g);
            setDayEmissive(matByName.mat_bkl_gem, g, 0.28);
            setNightEmissive(matByName.mat_bkl_gem, g, 1.45);
        }
    });

    // Helper for 2D regular polygon ring points
    const makeRingPts = (rad, segs) => {
        const pts = [];
        for (let i = 0; i < segs; i++) {
            const a = (i / segs) * Math.PI * 2;
            pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
        }
        return pts;
    };

    // 1. Primary Dished Steel Buckler Body (watertight lathe rotated +Y -> +Z)
    const dishProfile = [
        [0, L.dishCenterBackZ],
        [L.rBoss * 0.72, L.dishCenterBackZ - 0.004 * S],
        [L.rBuckler * 0.56, L.dishRimBackZ + 0.012 * S],
        [L.rBuckler * 0.92, L.dishRimBackZ],
        [L.rBuckler, L.dishRimBackZ + 0.008 * S],
        [L.rBuckler, L.dishRimFrontZ - 0.006 * S],
        [L.rBuckler * 0.92, L.dishRimFrontZ],
        [L.rBuckler * 0.56, L.dishRimFrontZ + 0.014 * S],
        [L.rBoss * 0.80, L.dishCenterFrontZ - 0.002 * S],
        [0, L.dishCenterFrontZ]
    ];
    const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishProfile, 28, null, 38), 0.14);
    const dishMesh = markNamedPart(makeMesh('buckler_main_dish', dishGeo, matSteel));
    dishMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(dishMesh);
    dishGeo.dispose();

    // 2. Chunky Chamfered Outer Rim Band (annular beveled extrude along Z)
    const rimOuterPts = makeRingPts(L.rimOuterR, 24);
    const rimInnerPts = makeRingPts(L.rimInnerR, 24).reverse();
    const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rimOuterPts, L.rimDepth, 0.007 * S, {
        axis: 'z', holes: [rimInnerPts], bevelSegments: 2
    }), 0.15);
    const rimMesh = markNamedPart(makeMesh('buckler_rim_band', rimGeo, matTrim));
    rimMesh.position.set(0, 0, L.rimCenterZ);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    // 3. Four Diagonal Sculpted Steel Reinforcement Ribs (45°, 135°, 225°, 315°)
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const ca = Math.cos(ang);
        const sa = Math.sin(ang);
        const r0 = L.rBoss * 0.92;
        const r1 = L.rBuckler * 0.56;
        const r2 = L.rBuckler * 0.94;
        const ribGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [ca * r0, sa * r0, L.dishCenterFrontZ - 0.004 * S],
            [ca * r1, sa * r1, L.dishRimFrontZ + 0.014 * S],
            [ca * r2, sa * r2, L.dishRimFrontZ - 0.002 * S]
        ], [0.014 * S, 0.012 * S, 0.010 * S], 10, 8, {
            profile: 'd_trim', normalHint: [0, 0, 1], aspect: 0.72
        }), 0.12);
        const ribMesh = makeMesh(`buckler_rib_${i}`, ribGeo, matIron);
        animGroup.add(ribMesh);
        ribGeo.dispose();
    }

    // 4. Four Cardinal Rim Clasp Brackets (0°, 90°, 180°, 270°)
    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, L.rimDepth + 0.014 * S, 0.007 * S, 2, 2.4), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const clasp = makeMesh(`rim_clasp_${i}`, claspGeo, matIron);
        clasp.position.set(Math.cos(ang) * (L.rBuckler - 0.002 * S), Math.sin(ang) * (L.rBuckler - 0.002 * S), L.rimCenterZ);
        clasp.rotation.z = ang + Math.PI * 0.5;
        animGroup.add(clasp);
    }
    claspGeo.dispose();

    // 5. Central Sculpted Umbo Boss Flange & Hemispherical Dome
    const flangePts = makeRingPts(L.rBoss * 1.24, 12);
    const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.020 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
    }), 0.14);
    const flangeMesh = markNamedPart(makeMesh('buckler_boss_flange', flangeGeo, matTrim));
    flangeMesh.position.set(0, 0, L.dishCenterFrontZ + 0.004 * S);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const bossProfile = [
        [0, L.dishCenterFrontZ - 0.005 * S],
        [L.rBoss * 0.96, L.dishCenterFrontZ - 0.005 * S],
        [L.rBoss * 0.94, L.dishCenterFrontZ + 0.018 * S],
        [L.rBoss * 0.82, L.dishCenterFrontZ + 0.044 * S],
        [L.rBoss * 0.56, L.dishCenterFrontZ + 0.064 * S],
        [L.rBoss * 0.26, L.bossTipZ - 0.004 * S],
        [0, L.bossTipZ]
    ];
    const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(bossProfile, 22, null, 34), 0.16);
    const bossMesh = markNamedPart(makeMesh('buckler_boss_dome', bossGeo, matSteel));
    bossMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bossMesh);
    bossGeo.dispose();

    // Six chunky domed rivets pinning the boss flange
    const bossRivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const riv = makeMesh(`boss_rivet_${i}`, bossRivetGeo, matSteel);
        riv.position.set(Math.cos(a) * L.rBoss * 1.09, Math.sin(a) * L.rBoss * 1.09, L.dishCenterFrontZ + 0.014 * S);
        animGroup.add(riv);
    }
    bossRivetGeo.dispose();

    // 6. Central Energy Core Pivot & Modular Boss Spike
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, L.bossTipZ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (hasBossSpike) {
        const collarPts = makeRingPts(L.rBoss * 0.42, 8);
        const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, 0.016 * S, 0.004 * S, {
            axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
        }), 0.14);
        const spikeCollar = markNamedPart(makeMesh('buckler_spike_collar', collarGeo, matTrim));
        spikeCollar.position.set(0, 0, L.bossTipZ - 0.004 * S);
        animGroup.add(spikeCollar);
        collarGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rBoss * 0.28, 0.072 * S, 4, 1)), 0.18);
        const bossSpike = markNamedPart(makeMesh('buckler_boss_spike', spikeGeo, matSteel));
        bossSpike.rotation.x = Math.PI * 0.5;
        bossSpike.position.set(0, 0, L.bossTipZ + 0.032 * S);
        animGroup.add(bossSpike);
        spikeGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)), 0.12);
        for (let i = 0; i < 4; i++) {
            const a = (i * 0.5 + 0.25) * Math.PI;
            const shard = makeMesh(`boss_rune_stud_${i}`, shardGeo, matGem, false);
            shard.position.set(Math.cos(a) * L.rBoss * 0.34, Math.sin(a) * L.rBoss * 0.34, 0.006 * S);
            corePivot.add(shard);
        }
        shardGeo.dispose();
    } else {
        const bezelOuter = makeRingPts(L.rBoss * 0.46, 8);
        const bezelInner = makeRingPts(L.rBoss * 0.30, 8).reverse();
        const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelOuter, 0.016 * S, 0.003 * S, {
            axis: 'z', holes: [bezelInner], bevelSegments: 2
        }), 0.14);
        const gemBezel = markNamedPart(makeMesh('buckler_gem_bezel', bezelGeo, matTrim));
        gemBezel.position.set(0, 0, L.bossTipZ - 0.003 * S);
        animGroup.add(gemBezel);
        bezelGeo.dispose();

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBoss * 0.31, 0)), 0.14);
        const coreGem = makeMesh('buckler_core_gem', gemGeo, matGem, false);
        coreGem.scale.set(1.0, 1.0, 0.58);
        coreGem.position.set(0, 0, 0.004 * S);
        corePivot.add(coreGem);
        gemGeo.dispose();
    }

    // 7. Structural Rim Hardware Variants (rolled / riveted / spiked)
    if (rimStyle === 'riveted') {
        const rimRivGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
        for (let i = 0; i < 12; i++) {
            if (i % 3 === 0) continue; // skip cardinal clasp positions
            const a = (i / 12) * Math.PI * 2;
            const rr = L.rBuckler - 0.006 * S;
            const riv = makeMesh(`rim_rivet_${i}`, rimRivGeo, matSteel);
            riv.position.set(Math.cos(a) * rr, Math.sin(a) * rr, L.rimCenterZ + L.rimDepth * 0.5 + 0.002 * S);
            animGroup.add(riv);
        }
        rimRivGeo.dispose();
    } else if (rimStyle === 'spiked') {
        const rimSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.015 * S, 0.048 * S, 4, 1)), 0.16);
        const rimCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.006 * S, 2, 2.4), 0.12);
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const ca = Math.cos(a);
            const sa = Math.sin(a);
            const baseR = L.rimOuterR - 0.006 * S;
            const col = makeMesh(`rim_spike_base_${i}`, rimCollarGeo, matIron);
            col.position.set(ca * baseR, sa * baseR, L.rimCenterZ);
            col.rotation.z = a;
            animGroup.add(col);

            const spk = makeMesh(`rim_spike_${i}`, rimSpikeGeo, matSteel);
            spk.position.set(ca * (L.rimOuterR + 0.018 * S), sa * (L.rimOuterR + 0.018 * S), L.rimCenterZ);
            spk.rotation.z = a - Math.PI * 0.5;
            animGroup.add(spk);
        }
        rimSpikeGeo.dispose();
        rimCollarGeo.dispose();
    } else {
        const innerBezelOuter = makeRingPts(L.rBuckler * 0.80, 24);
        const innerBezelInner = makeRingPts(L.rBuckler * 0.72, 24).reverse();
        const innerBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerBezelOuter, 0.012 * S, 0.003 * S, {
            axis: 'z', holes: [innerBezelInner], bevelSegments: 2
        }), 0.14);
        const innerBezel = markNamedPart(makeMesh('buckler_inner_bezel', innerBezelGeo, matTrim));
        innerBezel.position.set(0, 0, L.dishRimFrontZ + 0.012 * S);
        animGroup.add(innerBezel);
        innerBezelGeo.dispose();
    }

    // 8. Unobstructed Circular Heraldic Stamp Decal at 12-o'clock on Front Dish
    const crestMat = makeCanvasDecal('mat_bkl_heraldry', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = pal.iron;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.18);
        ctx2d.lineTo(w * 0.72, cy);
        ctx2d.lineTo(cx, h * 0.82);
        ctx2d.lineTo(w * 0.28, cy);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.26 });

    const decalY = (L.rBoss * 1.24 + L.rimInnerR) * 0.5;
    const decalDiam = Math.min(0.068 * S, (L.rimInnerR - L.rBoss * 1.24) * 0.78);
    mountSurfaceDecal('buckler_heraldry_decal', dishMesh, crestMat, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', offsetUV: [0, decalY], surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto', parent: animGroup
    });

    // 9. Detailed -Z Rear Anatomy (Leather Liner, Cross-Braces, Knuckle Cushion, Straps, Grip Bar)
    const linerProfile = [
        [0, L.dishCenterBackZ + 0.002 * S],
        [L.rBuckler * 0.82, L.dishRimBackZ + 0.008 * S],
        [L.rBuckler * 0.84, L.dishRimBackZ - 0.002 * S],
        [L.rBuckler * 0.52, L.dishRimBackZ + 0.006 * S],
        [L.rBoss * 0.76, L.dishCenterBackZ - 0.010 * S],
        [0, L.dishCenterBackZ - 0.008 * S]
    ];
    const linerGeo = makeLatheProfile(linerProfile, 24, null, 36);
    const linerMesh = markNamedPart(makeMesh('buckler_rear_liner', linerGeo, matLeather));
    linerMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(linerMesh);
    linerGeo.dispose();

    const braceSpan = L.rBuckler * 1.62;
    const braceHGeo = bakeConvexEdgeHighlight(makeRoundedBox(braceSpan, 0.032 * S, 0.014 * S, 0.005 * S, 2, 2.4), 0.10);
    const braceH = markNamedPart(makeMesh('rear_brace_h', braceHGeo, matIron));
    braceH.position.set(0, 0, L.dishRimBackZ + 0.010 * S);
    animGroup.add(braceH);
    braceHGeo.dispose();

    const braceVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, braceSpan, 0.014 * S, 0.005 * S, 2, 2.4), 0.10);
    const braceV = markNamedPart(makeMesh('rear_brace_v', braceVGeo, matIron));
    braceV.position.set(0, 0, L.dishRimBackZ + 0.018 * S);
    animGroup.add(braceV);
    braceVGeo.dispose();

    const rearRivGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const rr = L.rBuckler * 0.68;
        const riv = makeMesh(`rear_rivet_${i}`, rearRivGeo, matTrim);
        riv.position.set(Math.cos(a) * rr, Math.sin(a) * rr, L.dishRimBackZ + 0.002 * S);
        animGroup.add(riv);
    }
    rearRivGeo.dispose();

    // Padded leather knuckle cushion & twin keeper straps with brass buckles
    const padGeo = makeRoundedBox(0.088 * S, 0.118 * S, 0.022 * S, 0.009 * S, 2, 2.5);
    const knucklePad = markNamedPart(makeMesh('rear_knuckle_pad', padGeo, matLeather));
    knucklePad.position.set(0, 0, L.dishCenterBackZ - 0.010 * S);
    animGroup.add(knucklePad);
    padGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, 0.012 * S, 0.004 * S, 2, 2.4), 0.12);
    for (const [idx, sx] of [-1, 1].entries()) {
        const tag = sx > 0 ? 'l' : 'r';
        const strapGeo = makeTaperedTube([
            [sx * 0.040 * S, -0.048 * S, L.dishCenterBackZ - 0.012 * S],
            [sx * 0.072 * S, -0.048 * S, L.dishRimBackZ + 0.002 * S],
            [sx * 0.072 * S, 0.048 * S, L.dishRimBackZ + 0.002 * S],
            [sx * 0.040 * S, 0.048 * S, L.dishCenterBackZ - 0.012 * S]
        ], 0.011 * S, 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, -1] });
        const strap = makeMesh(`rear_strap_${tag}`, strapGeo, matGrip);
        animGroup.add(strap);
        strapGeo.dispose();

        const bkl = makeMesh(`rear_buckle_${tag}`, buckleGeo, matTrim);
        bkl.position.set(sx * 0.074 * S, (idx === 0 ? -0.012 : 0.012) * S, L.dishRimBackZ - 0.004 * S);
        animGroup.add(bkl);
    }
    buckleGeo.dispose();

    // Central Ergonomic Grip Bar strictly centered at [0, 0, 0] along Y
    const gh = L.gripLen * 0.5;
    const gripCoreGeo = makeLatheProfile([
        [0, -gh - 0.008 * S],
        [L.rGrip * 1.18, -gh - 0.006 * S],
        [L.rGrip * 1.12, -gh + 0.010 * S],
        [L.rGrip * 0.96, -gh * 0.45],
        [L.rGrip * 1.04, 0],
        [L.rGrip * 0.96, gh * 0.45],
        [L.rGrip * 1.12, gh - 0.010 * S],
        [L.rGrip * 1.18, gh + 0.006 * S],
        [0, gh + 0.008 * S]
    ], 16, null, 32);
    const gripBar = markNamedPart(makeMesh('buckler_grip_bar', gripCoreGeo, matIron));
    animGroup.add(gripBar);
    gripCoreGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rGrip * 1.02, -gh * 0.84, gh * 0.84, {
        turns: 5, samples: 40, thickness: 0.0045 * S, width: 0.015 * S, embed: 0.001 * S, profile: 'strap'
    });
    const gripWrap = markNamedPart(makeMesh('buckler_grip_wrap', wrapGeo, matGrip));
    animGroup.add(gripWrap);
    wrapGeo.dispose();

    // Forged arched tang brackets anchoring top & bottom of grip bar into rear brace
    for (const sy of [-1, 1]) {
        const tag = sy > 0 ? 'top' : 'bot';
        const tangGeo = bakeConvexEdgeHighlight(makeTaperedTube([
            [0, sy * (gh - 0.004 * S), 0],
            [0, sy * (gh + 0.022 * S), 0.012 * S],
            [0, sy * (gh + 0.048 * S), L.dishRimBackZ + 0.016 * S],
            [0, sy * (gh + 0.072 * S), L.dishRimBackZ + 0.022 * S]
        ], [0.014 * S, 0.013 * S, 0.014 * S, 0.012 * S], 10, 6, {
            profile: 'strap', aspect: 0.55, normalHint: [0, 0, -1]
        }), 0.12);
        const tang = markNamedPart(makeMesh(`grip_bracket_${tag}`, tangGeo, matIron));
        animGroup.add(tang);
        tangGeo.dispose();
    }

    // Skinned Leather Wrist Lanyard hanging from bottom grip tang (<= 0.12 m)
    const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -gh - 0.010 * S, -0.006 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 40], z: [-40, 40] }
    }));
    const lanyard = makeSkinnedTube('buckler_wrist_lanyard', [
        [0, 0, 0],
        [0.008 * S, -0.052 * S, -0.012 * S],
        [0.004 * S, -0.108 * S, -0.018 * S]
    ], [0.009 * S, 0.011 * S, 0.007 * S], matGrip, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'strap', aspect: 0.36
    });
    for (const b of lanyard.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
    }

    // Standard Sockets & Analytical Collider
    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'shield' });
    addSocket('tip_fx', animGroup, [0, 0, L.tipFxZ], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail', 'vfx_impact'] });
    addAutoCollider(animGroup, { name: 'col_buckler_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}