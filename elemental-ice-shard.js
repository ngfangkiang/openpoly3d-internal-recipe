// Asset: elemental_ice_shard | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Archetype: projectile_ammo (arcane_bolt) | Rig: projectile_flight | Pivot: center (+Z flight)

export const meta = {
    id: 'elemental_ice_shard',
    name: 'Elemental Ice Shard',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'energy_core'],
    sceneTags: ['projectile', 'ice', 'frost', 'shard', 'arcane', 'elemental', 'mage', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        frostPalette: { type: 'select', group: 'style', default: 'glacier', options: ['glacier', 'permafrost', 'aurora'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shardLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.66, max: 1.08, step: 0.06 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasFrostRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Lance Shard', values: { frostPalette: 'glacier', accentColor: '', shardLength: 0.88, finCount: 3, hasFrostRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Frostbite Dart', values: { frostPalette: 'permafrost', accentColor: '', shardLength: 0.66, finCount: 3, hasFrostRing: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Permafrost Sovereign', values: { frostPalette: 'glacier', accentColor: '#7CEEFF', shardLength: 1.08, finCount: 4, hasFrostRing: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aurora Conduit Shard', values: { frostPalette: 'aurora', accentColor: '#00E5FF', shardLength: 0.94, finCount: 3, hasFrostRing: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quad-Fin Ice Pike', values: { frostPalette: 'permafrost', accentColor: '#6B8CFF', shardLength: 0.78, finCount: 4, hasFrostRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['frost_mage_staff', 'glacial_crystal_orb', 'blizzard_vortex_rune', 'arctic_frost_archer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const frostPalette = pick(options.frostPalette, ['glacier', 'permafrost', 'aurora'], 'glacier');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shardLength = clamp(options.shardLength, 0.66, 1.08, 0.88);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasFrostRing = options.hasFrostRing !== undefined ? Boolean(options.hasFrostRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ frostPalette, accentColor, shardLength, finCount, hasFrostRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: frostPalette === 'aurora' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        glacier: { shell: '#A8EAFF', ice: '#5CC8F2', rime: '#4C5E73', metal: '#B8C8D8', glow: '#00E5FF' },
        permafrost: { shell: '#9CD4FF', ice: '#3C8AD6', rime: '#3B485C', metal: '#8E9FB2', glow: '#5CA8FF' },
        aurora: { shell: '#B6F5FF', ice: '#4BB8D9', rime: '#494E6B', metal: '#C6D4E6', glow: '#2CF5D4' }
    };
    const pal = PALETTES[frostPalette] || PALETTES.glacier;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: shardLength * S,
        halfL: shardLength * 0.5 * S,
        rShaft: 0.019 * S,
        rCollar: 0.032 * S,
        rRing: 0.056 * S,
        headLen: 0.25 * S,
        collarLen: 0.092 * S,
        vaneLen: 0.20 * S
    });

    const matIceShell = makeMat('mat_ice_shell', 'glass_clear', {
        color: pal.shell,
        roughness: 0.10,
        metalness: 0.14,
        transparent: true,
        opacity: 0.72,
        side: THREE.FrontSide,
        depthWrite: false,
        transparentLayer: 'outer',
        aoAxis: 'radial_y'
    });
    const matIceSolid = makeMat('mat_ice_solid', 'primary_surface', {
        color: pal.ice,
        roughness: 0.34,
        metalness: 0.10,
        hdrClearcoat: 0.65,
        hdrClearcoatRoughness: 0.18,
        aoAxis: 'radial_y'
    });
    const matRimeStone = makeMat('mat_rime_stone', 'stone_mineral', {
        color: pal.rime,
        roughness: 0.86,
        metalness: 0.04,
        microKind: 'stone',
        aoAxis: 'radial_y'
    });
    const matFrostMetal = makeMat('mat_frost_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.24,
        metalness: 0.56,
        hdrMetalness: 0.90,
        aoAxis: 'radial_y'
    });
    const matCoreGlow = makeMat('mat_cryo_core', 'emissive_core', {
        color: glowHex,
        roughness: 0.10,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.60 : 0.42,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.60,
        nightUseAccent: true,
        aoAxis: 'uniform'
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.frostPalette] || PALETTES.glacier;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ice_shell) matByName.mat_ice_shell.color.set(p.shell);
        if (matByName.mat_ice_solid) matByName.mat_ice_solid.color.set(p.ice);
        if (matByName.mat_rime_stone) matByName.mat_rime_stone.color.set(p.rime);
        if (matByName.mat_frost_metal) matByName.mat_frost_metal.color.set(p.metal);
        if (matByName.mat_cryo_core) {
            matByName.mat_cryo_core.color.set(g);
            setDayEmissive(matByName.mat_cryo_core, g, 0.42);
            setNightEmissive(matByName.mat_cryo_core, g, 1.60);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: roleProfile.idleMotion
    }));

    const shaftStartZ = -L.halfL + 0.045 * S;
    const shaftEndZ = L.halfL - L.headLen;

    // Stage 1: Dual-Layer Faceted Elemental Ice Warhead (+Z)
    const innerBladeGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeDiamondBlade(L.headLen * 0.80, 0.042 * S, 0.056 * S, 0.022 * S, 0.36)),
        0.14
    );
    innerBladeGeo.rotateX(Math.PI * 0.5);
    const innerCoreMesh = markNamedPart(makeMesh('ice_warhead_core', innerBladeGeo, matCoreGlow));
    innerCoreMesh.position.set(0, 0, shaftEndZ + 0.012 * S);
    spinPivot.add(innerCoreMesh);
    innerBladeGeo.dispose();

    const outerBladeGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeDiamondBlade(L.headLen, 0.072 * S, 0.094 * S, 0.042 * S, 0.38)),
        0.18
    );
    outerBladeGeo.rotateX(Math.PI * 0.5);
    const outerShellMesh = markNamedPart(makeMesh('ice_warhead_shell', outerBladeGeo, matIceShell));
    outerShellMesh.position.set(0, 0, shaftEndZ);
    spinPivot.add(outerShellMesh);
    outerBladeGeo.dispose();

    const barbGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeBeveledExtrude([
            [0, -0.024 * S],
            [0.068 * S, -0.044 * S],
            [0.052 * S, 0.036 * S],
            [0.018 * S, 0.098 * S],
            [0, 0.088 * S]
        ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S })),
        0.16
    );
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2;
        const barb = markNamedPart(makeMesh(`ice_warhead_barb_${i + 1}`, barbGeo, matIceSolid));
        barb.rotation.order = 'ZYX';
        barb.rotation.set(Math.PI * 0.5, 0, ang);
        barb.position.set(Math.cos(ang) * 0.010 * S, Math.sin(ang) * 0.010 * S, shaftEndZ + 0.055 * S);
        spinPivot.add(barb);
    }
    barbGeo.dispose();

    const spurGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeDiamondBlade(0.095 * S, 0.022 * S, 0.030 * S, 0.016 * S, 0.34)),
        0.14
    );
    spurGeo.rotateX(Math.PI * 0.5);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 3;
        const spur = makeMesh(`ice_warhead_splinter_${i + 1}`, spurGeo, matIceSolid);
        spur.rotation.order = 'ZYX';
        spur.rotation.set(-0.24, 0, ang);
        spur.position.set(Math.cos(ang) * 0.024 * S, Math.sin(ang) * 0.024 * S, shaftEndZ + 0.022 * S);
        spinPivot.add(spur);
    }
    spurGeo.dispose();

    // Stage 2: Sculpted Frost-Iron Collar, Retaining Clamps & Cryo-Vents
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.12, 0],
        [L.rCollar * 1.08, 0.018 * S],
        [L.rCollar * 1.16, L.collarLen * 0.52],
        [L.rCollar * 0.94, L.collarLen],
        [0, L.collarLen]
    ], 12), 0.12);
    collarGeo.rotateX(Math.PI * 0.5);
    const collarMesh = markNamedPart(makeMesh('ice_ferrule_collar', collarGeo, matFrostMetal));
    collarMesh.position.set(0, 0, shaftEndZ - L.collarLen * 0.62);
    spinPivot.add(collarMesh);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.024 * S, 0.054 * S, 0.018 * S, 0.005 * S, 0.009 * S, 0.0025 * S);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5;
        const vent = makeMesh(`ice_collar_vent_${i + 1}`, ventGeo, matRimeStone);
        vent.position.set(
            Math.cos(ang) * L.rCollar * 1.02,
            Math.sin(ang) * L.rCollar * 1.02,
            shaftEndZ - L.collarLen * 0.14
        );
        vent.rotation.set(Math.PI * 0.5, 0, ang - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [0.016 * S, 0],
        [0.018 * S, 0.058 * S],
        [0.006 * S, 0.088 * S],
        [0, 0.072 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S }), 0.12);
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const clampMesh = makeMesh(`ice_collar_clamp_${i + 1}`, clampGeo, matFrostMetal);
        clampMesh.rotation.order = 'ZYX';
        clampMesh.rotation.set(0.06, 0, ang);
        clampMesh.position.set(
            Math.cos(ang) * L.rCollar * 0.88,
            Math.sin(ang) * L.rCollar * 0.88,
            shaftEndZ - 0.016 * S
        );
        spinPivot.add(clampMesh);
    }
    clampGeo.dispose();

    const matRuneDecal = makeCanvasDecal('mat_cryo_rune_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#0F2436';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#7CEEFF';
        ctx2d.lineWidth = Math.max(3, Math.round(h * 0.06));
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.30;
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
            ctx2d.stroke();
        }
        ctx2d.fillStyle = '#E6FBFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, r * 0.28, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256,
        height: 128,
        roughness: 0.28,
        metalness: 0.20,
        nightEmissive: '#00E5FF',
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });
    mountSurfaceDecal('ice_rune_stencil', collarMesh, matRuneDecal, [0.026 * S, 0.028 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        conformToSurface: 'auto',
        parent: spinPivot
    });

    // Stage 3: Faceted Glacial Crystal Shaft, Rime Spiral & Binding Rings
    const shaftGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeLatheProfile([
            [0, shaftStartZ],
            [L.rShaft * 0.82, shaftStartZ],
            [L.rShaft * 1.04, shaftStartZ + 0.09 * S],
            [L.rShaft * 0.96, 0],
            [L.rShaft * 1.18, shaftEndZ - L.collarLen * 0.45],
            [0, shaftEndZ - L.collarLen * 0.45]
        ], 8)),
        0.14
    );
    shaftGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('ice_main_shaft', shaftGeo, matIceSolid)));
    shaftGeo.dispose();

    const spiralPts = [];
    const spiralStartZ = shaftStartZ + L.vaneLen * 0.72;
    const spiralSpanZ = Math.max(0.14 * S, (shaftEndZ - L.collarLen * 0.65) - spiralStartZ);
    for (let k = 0; k <= 26; k++) {
        const t = k / 26;
        const ang = t * Math.PI * 5;
        const r = L.rShaft * 1.08 + 0.002 * S;
        spiralPts.push([Math.cos(ang) * r, Math.sin(ang) * r, spiralStartZ + t * spiralSpanZ]);
    }
    const spiralGeo = makeTaperedTube(spiralPts, 0.0065 * S, 26, 6, { profile: 'd_trim' });
    spinPivot.add(markNamedPart(makeMesh('ice_rime_spiral', spiralGeo, matRimeStone)));
    spiralGeo.dispose();

    const ribLen = Math.max(0.16 * S, spiralSpanZ * 0.92);
    const ribGeo = makeRoundedBox(0.007 * S, 0.007 * S, ribLen, 0.0025 * S, 1, 2.4);
    for (let i = 0; i < 4; i++) {
        const ang = i * Math.PI * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`ice_shaft_rib_${i + 1}`, ribGeo, matFrostMetal);
        rib.position.set(
            Math.cos(ang) * (L.rShaft * 0.98),
            Math.sin(ang) * (L.rShaft * 0.98),
            spiralStartZ + spiralSpanZ * 0.5
        );
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const ringBandGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.36, 0.004 * S],
        [L.rShaft * 1.40, 0.022 * S],
        [L.rShaft * 1.05, 0.028 * S],
        [0, 0.028 * S]
    ], 12);
    ringBandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, spiralStartZ - 0.012 * S], [2, spiralStartZ + spiralSpanZ * 0.56]]) {
        const band = makeMesh(`ice_shaft_ring_${bi}`, ringBandGeo, matFrostMetal);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    ringBandGeo.dispose();

    // Stage 4: Helical Crystalline Stabilizer Fins & Recessed Cryo-Nozzle
    const finGeo = bakeConvexEdgeHighlight(
        makeFaceted(makeBeveledExtrude([
            [0, 0],
            [L.vaneLen * 0.84, 0],
            [L.vaneLen, 0.056 * S],
            [L.vaneLen * 0.56, 0.068 * S],
            [L.vaneLen * 0.40, 0.044 * S],
            [L.vaneLen * 0.22, 0.058 * S],
            [0.018 * S, 0.024 * S]
        ], 0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.003 * S })),
        0.16
    );
    const finBracketGeo = makeRoundedBox(0.015 * S, 0.014 * S, L.vaneLen * 0.58, 0.004 * S, 2, 2.3);
    for (let i = 0; i < finCount; i++) {
        const ang = (i / finCount) * Math.PI * 2;
        const fin = markNamedPart(makeMesh(`ice_stabilizer_fin_${i + 1}`, finGeo, matIceSolid));
        fin.rotation.order = 'ZYX';
        fin.rotation.set(0.08, 0, ang);
        fin.position.set(Math.cos(ang) * L.rShaft * 0.82, Math.sin(ang) * L.rShaft * 0.82, shaftStartZ + 0.015 * S);
        spinPivot.add(fin);

        const bracket = makeMesh(`ice_fin_bracket_${i + 1}`, finBracketGeo, matFrostMetal);
        bracket.rotation.order = 'ZYX';
        bracket.rotation.set(0, 0, ang);
        bracket.position.set(Math.cos(ang) * L.rShaft * 0.96, Math.sin(ang) * L.rShaft * 0.96, shaftStartZ + L.vaneLen * 0.36);
        spinPivot.add(bracket);
    }
    finGeo.dispose();
    finBracketGeo.dispose();

    const nozzleGeo = makeRecessedPanel(L.rShaft * 2.25, L.rShaft * 2.25, 0.046 * S, 0.006 * S, 0.024 * S, 0.004 * S);
    const nozzleMesh = markNamedPart(makeMesh('ice_rear_nozzle', nozzleGeo, matFrostMetal));
    nozzleMesh.rotation.y = Math.PI;
    nozzleMesh.position.set(0, 0, shaftStartZ - 0.014 * S);
    spinPivot.add(nozzleMesh);
    nozzleGeo.dispose();

    const nozzleCoreGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 0.62, 0],
        [L.rShaft * 0.52, 0.018 * S],
        [0, 0.022 * S]
    ], 10);
    nozzleCoreGeo.rotateX(-Math.PI * 0.5);
    const nozzleCore = makeMesh('ice_nozzle_core', nozzleCoreGeo, matCoreGlow, false);
    nozzleCore.position.set(0, 0, shaftStartZ - 0.012 * S);
    spinPivot.add(nozzleCore);
    nozzleCoreGeo.dispose();

    // Stage 5: Optional Counter-Rotating Cryo-Rune Ring (core_pivot)
    if (hasFrostRing) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, shaftEndZ - 0.028 * S], {
            role: 'energy_core',
            order: 'XYZ',
            axes: ['z'],
            idleMotion: { spinRpm: -34, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = makeFaceted(new THREE.TorusGeometry(L.rRing, 0.0065 * S, 6, 12));
        const ringMesh = markNamedPart(makeMesh('ice_energy_ring', ringGeo, matCoreGlow, false));
        ringMesh.userData.allowFloat = true;
        corePivot.add(ringMesh);
        ringGeo.dispose();

        const orbitShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), 0.16);
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const sh = makeMesh(`ice_orbit_shard_${i + 1}`, orbitShardGeo, matIceSolid, false);
            sh.position.set(Math.cos(ang) * (L.rRing + 0.010 * S), Math.sin(ang) * (L.rRing + 0.010 * S), 0);
            sh.rotation.set(0.35, 0, ang);
            sh.userData.allowFloat = true;
            corePivot.add(sh);
        }
        orbitShardGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, shaftEndZ + L.headLen], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, shaftStartZ - 0.038 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, {
        name: 'col_ice_shard_main',
        type: 'capsule',
        axis: 'z',
        parentNode: animGroup,
        layer: 'projectile'
    });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}