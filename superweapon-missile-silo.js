// Asset: superweapon_missile_silo | Pack: rts_base | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (RTS Base Fortification) | Rig: static_diorama + articulated blast doors, missile elevator & radar

export const meta = {
    id: 'superweapon_missile_silo',
    name: 'Superweapon Missile Silo',
    pack: 'rts_base',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.4, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rts_superweapon', 'openable_blast_doors', 'elevating_missile', 'night_beacon'],
    sceneTags: ['rts', 'superweapon', 'missile', 'silo', 'bunker', 'base', 'building', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'crimson_syndicate', 'cobalt_vanguard'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bunkerWidth: { type: 'number', group: 'proportion', default: 5.6, min: 4.8, max: 6.4, step: 0.4 },
        launchState: { type: 'number', group: 'state', default: 0.65, min: 0.0, max: 1.0, step: 0.05 },
        hasCommandRadarAndGantry: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Launch Ready Silo', values: { colorway: 'tactical_olive', accentColor: '', bunkerWidth: 5.6, launchState: 0.65, hasCommandRadarAndGantry: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sealed Stealth Bunker', values: { colorway: 'tactical_olive', accentColor: '', bunkerWidth: 4.8, launchState: 0.0, hasCommandRadarAndGantry: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Full Ignition Fortress', values: { colorway: 'crimson_syndicate', accentColor: '', bunkerWidth: 6.4, launchState: 1.0, hasCommandRadarAndGantry: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Alert Silo', values: { colorway: 'cobalt_vanguard', accentColor: '#00E5FF', bunkerWidth: 6.0, launchState: 0.85, hasCommandRadarAndGantry: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Compact Heavy Silo', values: { colorway: 'crimson_syndicate', accentColor: '#FF9E2C', bunkerWidth: 6.0, launchState: 0.45, hasCommandRadarAndGantry: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['rts_command_center', 'rts_radar_dome', 'rts_power_plant', 'rts_missile_turret'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeOffsetGroup,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'crimson_syndicate', 'cobalt_vanguard'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bunkerWidth = clamp(options.bunkerWidth, 4.8, 6.4, 5.6);
    const launchState = clamp(options.launchState, 0.0, 1.0, 0.65);
    const hasCommandRadarAndGantry = options.hasCommandRadarAndGantry !== undefined ? Boolean(options.hasCommandRadarAndGantry) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, bunkerWidth, launchState, hasCommandRadarAndGantry, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: {
            concrete: '#7A8088', armor: '#4B5E47', steel: '#363D47',
            trim: '#D9A438', warhead: '#C93B4B', missileBody: '#DDE3EA', glow: '#FF9E2C'
        },
        crimson_syndicate: {
            concrete: '#6D6B73', armor: '#8A2E38', steel: '#2E323A',
            trim: '#D4A24C', warhead: '#2C313A', missileBody: '#D8DCE2', glow: '#FF3B6B'
        },
        cobalt_vanguard: {
            concrete: '#778290', armor: '#2E588A', steel: '#333C4A',
            trim: '#C9D4E0', warhead: '#2F6FD6', missileBody: '#EBF0F5', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bunkerWidth,
        launchState,
        hasCommandRadarAndGantry,
        plinthW: (bunkerWidth + 1.5) * S,
        plinthD: (bunkerWidth + 1.4) * S,
        plinthH: 0.36 * S,
        apronH: 0.16 * S,
        bunkerW: bunkerWidth * S,
        bunkerD: (bunkerWidth - 0.15) * S,
        bunkerH: 2.68 * S,
        bunkerTopY: 3.04 * S,
        pitFloorY: 0.64 * S,
        rSiloInner: 1.06 * S,
        rSiloOuter: 1.38 * S,
        rMissile: 0.56 * S,
        missileH: 2.26 * S,
        missileLiftMax: 2.38 * S,
        hatchW: 1.34 * S,
        hatchH: 0.24 * S,
        hatchD: 2.52 * S,
        hatchSlideMax: 1.02 * S,
        rDish: 0.62 * S,
        rTank: 0.44 * S
    });

    const matConcrete = makeMat('mat_silo_concrete', 'stone_mineral', {
        color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matArmor = makeMat('mat_silo_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.46, metalness: 0.08, microKind: 'panel_lines'
    });
    const matSteel = makeMat('mat_silo_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTrim = makeMat('mat_silo_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.42, metalness: 0.14
    });
    const matBrass = makeMat('mat_silo_brass', 'metal_hardware', {
        color: '#C8A04A', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matMissile = makeMat('mat_silo_missile', 'primary_surface', {
        color: pal.missileBody, roughness: 0.36, metalness: 0.18, microKind: 'panel_lines'
    });
    const matWarhead = makeMat('mat_silo_warhead', 'cloth_accent', {
        color: pal.warhead, roughness: 0.38, metalness: 0.10
    });
    const matGlass = makeMat('mat_silo_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matGlow = makeMat('mat_silo_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_silo_concrete) matByName.mat_silo_concrete.color.set(p.concrete);
        if (matByName.mat_silo_armor) matByName.mat_silo_armor.color.set(p.armor);
        if (matByName.mat_silo_steel) matByName.mat_silo_steel.color.set(p.steel);
        if (matByName.mat_silo_trim) matByName.mat_silo_trim.color.set(p.trim);
        if (matByName.mat_silo_missile) matByName.mat_silo_missile.color.set(p.missileBody);
        if (matByName.mat_silo_warhead) matByName.mat_silo_warhead.color.set(p.warhead);
        if (matByName.mat_silo_glow) {
            matByName.mat_silo_glow.color.set(g);
            setDayEmissive(matByName.mat_silo_glow, g, 0.35);
            setNightEmissive(matByName.mat_silo_glow, g, 1.65);
        }
    });

    // ---- 1. Stepped Plinth & Concrete Foundation ----
    const apron = makeMesh('silo_foundation_apron', makeRoundedBox(L.plinthW + 0.36 * S, L.apronH, L.plinthD + 0.36 * S, 0.08 * S, 2, 2.4), matSteel);
    apron.position.set(0, L.apronH * 0.5, 0);
    animGroup.add(apron);

    const plinth = markNamedPart(makeMesh('silo_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.12 * S, 2, 2.45), matConcrete));
    plinth.position.set(0, L.plinthH * 0.5 + 0.02 * S, 0);
    animGroup.add(plinth);

    const subFloor = makeMesh('silo_exhaust_pit_floor', makeRoundedBox(L.bunkerW - 0.24 * S, 0.28 * S, L.bunkerD - 0.24 * S, 0.06 * S, 1, 2.5), matSteel);
    subFloor.position.set(0, L.plinthH + 0.14 * S, 0);
    animGroup.add(subFloor);

    // ---- 2. Hollow Perimeter Bunker Walls & Armored Silo Tube ----
    const wallSpanX = (L.bunkerW * 0.5) - L.rSiloInner;
    const wallSpanZ = (L.bunkerD * 0.5) - L.rSiloInner;
    const wallY = L.plinthH + L.bunkerH * 0.5;

    const wallFront = markNamedPart(makeMesh('silo_bunker_wall_front', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, wallSpanZ + 0.14 * S, 0.12 * S, 2, 2.45, 0.92)), matConcrete));
    wallFront.position.set(0, wallY, L.rSiloInner + (wallSpanZ - 0.06 * S) * 0.5);
    const wallBack = markNamedPart(makeMesh('silo_bunker_wall_back', bakeConvexEdgeHighlight(makeRoundedBox(L.bunkerW, L.bunkerH, wallSpanZ + 0.14 * S, 0.12 * S, 2, 2.45, 0.92)), matConcrete));
    wallBack.position.set(0, wallY, -(L.rSiloInner + (wallSpanZ - 0.06 * S) * 0.5));
    const sideWallLen = L.rSiloInner * 2 + 0.26 * S;
    const wallLeft = markNamedPart(makeMesh('silo_bunker_wall_left', bakeConvexEdgeHighlight(makeRoundedBox(wallSpanX + 0.14 * S, L.bunkerH - 0.04 * S, sideWallLen, 0.10 * S, 2, 2.45, 0.93)), matConcrete));
    wallLeft.position.set(L.rSiloInner + (wallSpanX - 0.08 * S) * 0.5, wallY - 0.02 * S, 0);
    const wallRight = markNamedPart(makeMesh('silo_bunker_wall_right', bakeConvexEdgeHighlight(makeRoundedBox(wallSpanX + 0.14 * S, L.bunkerH - 0.04 * S, sideWallLen, 0.10 * S, 2, 2.45, 0.93)), matConcrete));
    wallRight.position.set(-(L.rSiloInner + (wallSpanX - 0.08 * S) * 0.5), wallY - 0.02 * S, 0);
    animGroup.add(wallFront, wallBack, wallLeft, wallRight);

    // Armored upper deck plates flanking the silo rim (stepped cleanly in Y & X/Z)
    const deckCapGeo = makeRoundedBox(L.bunkerW * 0.94, 0.20 * S, wallSpanZ * 0.88, 0.06 * S, 2, 2.4);
    for (const sz of [-1, 1]) {
        const cap = makeMesh(`silo_armor_deck_${sz > 0 ? 'f' : 'b'}`, deckCapGeo, matArmor);
        cap.position.set(0, L.bunkerTopY - 0.06 * S, sz * (L.rSiloOuter + (wallSpanZ * 0.40)));
        animGroup.add(cap);
    }
    deckCapGeo.dispose();

    // Inner circular steel silo shaft liner (watertight hollow lathe profile)
    const shaftLinerPts = [
        [L.rSiloInner, L.pitFloorY - 0.06 * S],
        [L.rSiloOuter, L.pitFloorY - 0.06 * S],
        [L.rSiloOuter, L.bunkerTopY + 0.06 * S],
        [L.rSiloOuter + 0.14 * S, L.bunkerTopY + 0.12 * S],
        [L.rSiloOuter + 0.14 * S, L.bunkerTopY + 0.24 * S],
        [L.rSiloInner + 0.06 * S, L.bunkerTopY + 0.24 * S],
        [L.rSiloInner, L.bunkerTopY + 0.16 * S],
        [L.rSiloInner, L.pitFloorY - 0.06 * S]
    ];
    const siloCollar = markNamedPart(makeMesh('silo_launch_tube_collar', bakeConvexEdgeHighlight(makeLatheProfile(shaftLinerPts, 24)), matSteel));
    animGroup.add(siloCollar);

    // Hazard warning trim ring around launch collar
    const hazardRingPts = [
        [L.rSiloOuter + 0.14 * S, L.bunkerTopY + 0.08 * S],
        [L.rSiloOuter + 0.26 * S, L.bunkerTopY + 0.08 * S],
        [L.rSiloOuter + 0.24 * S, L.bunkerTopY + 0.20 * S],
        [L.rSiloOuter + 0.14 * S, L.bunkerTopY + 0.20 * S],
        [L.rSiloOuter + 0.14 * S, L.bunkerTopY + 0.08 * S]
    ];
    animGroup.add(makeMesh('silo_hazard_trim_ring', makeLatheProfile(hazardRingPts, 24), matTrim));

    // Glowing heat-grate ring at bottom of exhaust pit
    const pitGlowPts = [
        [L.rSiloInner * 0.52, L.pitFloorY + 0.02 * S],
        [L.rSiloInner * 0.92, L.pitFloorY + 0.02 * S],
        [L.rSiloInner * 0.92, L.pitFloorY + 0.08 * S],
        [L.rSiloInner * 0.52, L.pitFloorY + 0.08 * S],
        [L.rSiloInner * 0.52, L.pitFloorY + 0.02 * S]
    ];
    animGroup.add(makeMesh('silo_pit_ignition_ring', makeLatheProfile(pitGlowPts, 20), matGlow, false));

    // Four heavy corner blast buttresses (strictly inside plinth bounds)
    const buttressPts = [
        [-0.38 * S, 0], [0.56 * S, 0], [0.42 * S, 0.72 * S], [0.16 * S, 2.24 * S], [-0.38 * S, 2.24 * S]
    ];
    const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.52 * S, 0.05 * S, { axis: 'x', cornerRadius: 0.04 * S }));
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const b = makeMesh(`silo_corner_buttress_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matArmor);
            b.position.set(sx * (L.bunkerW * 0.44), L.plinthH - 0.02 * S, sz * (L.bunkerD * 0.44));
            b.rotation.y = Math.atan2(sx, sz);
            animGroup.add(b);
        }
    }
    buttressGeo.dispose();

    // ---- 3. Articulated Twin Sliding Blast Doors (Zeroed Pivots + Offset Groups) ----
    const railGeo = makeRoundedBox(L.bunkerW * 0.86, 0.12 * S, 0.22 * S, 0.03 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
        const rail = makeMesh(`silo_hatch_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matSteel);
        rail.position.set(0, L.bunkerTopY + 0.24 * S, sz * (L.hatchD * 0.46));
        animGroup.add(rail);
    }
    railGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_silo_hazard_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#2A3038';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        for (let i = -h; i < w + h; i += 64) {
            ctx2d.beginPath();
            ctx2d.moveTo(i, 0); ctx2d.lineTo(i + 32, 0);
            ctx2d.lineTo(i - 48, h); ctx2d.lineTo(i - 80, h);
            ctx2d.closePath(); ctx2d.fill();
        }
        ctx2d.fillStyle = '#1E2228';
        ctx2d.fillRect(w * 0.14, h * 0.24, w * 0.72, h * 0.52);
        ctx2d.strokeStyle = '#E6A82E';
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(w * 0.14, h * 0.24, w * 0.72, h * 0.52);
        ctx2d.fillStyle = '#F2F5F8';
        ctx2d.font = 'bold 64px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('SILO 01', w * 0.5, h * 0.51, w * 0.64);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });

    const hatchY = L.bunkerTopY + 0.34 * S;
    const hatchLPivot = mountPivotAtLocal('hatch_l_pivot', animGroup, [L.hatchW * 0.5 + 0.01 * S, hatchY, 0], {
        role: 'blast_door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [0, L.hatchSlideMax] }, defaultOpenRatio: launchState
    });
    const hatchLOffset = makeOffsetGroup(hatchLPivot, 'hatch_l_offset', { rot: [0, 0, 0], pos: [L.hatchSlideMax * launchState, 0, 0] });

    const hatchRPivot = mountPivotAtLocal('hatch_r_pivot', animGroup, [-(L.hatchW * 0.5 + 0.01 * S), hatchY, 0], {
        role: 'blast_door_slide', kind: 'prismatic_slide', axes: ['x'],
        limitsMeters: { x: [-L.hatchSlideMax, 0] }, defaultOpenRatio: launchState
    });
    const hatchROffset = makeOffsetGroup(hatchRPivot, 'hatch_r_offset', { rot: [0, 0, 0], pos: [-L.hatchSlideMax * launchState, 0, 0] });

    const doorSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, L.hatchD, 0.05 * S, 2, 2.45));
    const doorRibGeo = makeRoundedBox(L.hatchW * 0.84, 0.09 * S, 0.20 * S, 0.025 * S, 1, 2.5);
    const doorLugGeo = makeRoundedBox(0.18 * S, 0.14 * S, 0.28 * S, 0.03 * S, 1, 2.5);
    for (const [side, host, sgn] of [['l', hatchLOffset, 1], ['r', hatchROffset, -1]]) {
        const door = markNamedPart(makeMesh(`silo_blast_door_${side}`, doorSlabGeo, matArmor));
        host.add(door);
        for (const dz of [-0.74 * S, 0.74 * S]) {
            const rib = makeMesh(`silo_door_rib_${side}_${dz > 0 ? 'f' : 'b'}`, doorRibGeo, matSteel);
            rib.position.set(0, L.hatchH * 0.5 + 0.03 * S, dz);
            host.add(rib);
        }
        const lug = makeMesh(`silo_door_lock_${side}`, doorLugGeo, matBrass);
        lug.position.set(-sgn * (L.hatchW * 0.42), L.hatchH * 0.5 + 0.04 * S, 0);
        host.add(lug);
        mountSurfaceDecal(`silo_door_hazard_${side}`, door, matHazardDecal, [L.hatchW * 0.76, L.hatchD * 0.36], {
            face: '+y', surfaceOffset: 0.014 * S, parent: host
        });
    }
    doorSlabGeo.dispose(); doorRibGeo.dispose(); doorLugGeo.dispose();

    // ---- 4. Articulated Superweapon ICBM Missile Elevator ----
    const missilePivot = mountPivotAtLocal('missile_elevator_pivot', animGroup, [0, L.pitFloorY, 0], {
        role: 'missile_elevator', kind: 'prismatic_slide', axes: ['y'],
        limitsMeters: { y: [0, L.missileLiftMax] }, defaultOpenRatio: launchState
    });
    const missileOffset = makeOffsetGroup(missilePivot, 'missile_elevator_offset', { rot: [0, 0, 0], pos: [0, L.missileLiftMax * launchState, 0] });

    // Launch cradle platform under missile
    const cradlePts = [
        [0, 0], [L.rMissile * 1.48, 0], [L.rMissile * 1.54, 0.10 * S],
        [L.rMissile * 1.32, 0.16 * S], [0, 0.16 * S]
    ];
    missileOffset.add(makeMesh('missile_launch_cradle', makeLatheProfile(cradlePts, 16), matSteel));

    // Watertight multi-stage missile body (LatheProfile closed at [0, y0] and [0, y1])
    const bodyPts = [
        [0, 0.14 * S],
        [L.rMissile * 0.72, 0.14 * S],
        [L.rMissile * 0.88, 0.30 * S],
        [L.rMissile * 0.96, 0.56 * S],
        [L.rMissile, 1.18 * S],
        [L.rMissile * 0.94, 1.44 * S],
        [L.rMissile * 0.76, 1.52 * S],
        [0, 1.52 * S]
    ];
    const missileBody = markNamedPart(makeMesh('superweapon_missile_body', bakeConvexEdgeHighlight(makeLatheProfile(bodyPts, 20)), matMissile));
    missileOffset.add(missileBody);

    // Distinct warhead nosecone with chunky vinyl_chibi ogive curve
    const warheadPts = [
        [0, 1.48 * S],
        [L.rMissile * 0.78, 1.48 * S],
        [L.rMissile * 0.72, 1.72 * S],
        [L.rMissile * 0.50, 1.98 * S],
        [L.rMissile * 0.22, 2.18 * S],
        [0.06 * S, L.missileH],
        [0, L.missileH]
    ];
    const missileWarhead = markNamedPart(makeMesh('superweapon_missile_warhead', bakeConvexEdgeHighlight(makeLatheProfile(warheadPts, 20)), matWarhead));
    missileOffset.add(missileWarhead);

    // Standard core_pivot energy core band on missile stage collar
    const corePivot = mountPivotAtLocal('core_pivot', missileOffset, [0, 1.48 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const coreBandPts = [
        [0, -0.09 * S], [L.rMissile * 0.84, -0.09 * S],
        [L.rMissile * 0.90, 0], [L.rMissile * 0.84, 0.09 * S], [0, 0.09 * S]
    ];
    corePivot.add(markNamedPart(makeMesh('missile_plasma_core_band', makeLatheProfile(coreBandPts, 18), matGlow, false)));

    // Lower metallic stage band & thruster bell
    const stageBandPts = [
        [0, 0.68 * S], [L.rMissile * 1.03, 0.68 * S],
        [L.rMissile * 1.03, 0.86 * S], [0, 0.86 * S]
    ];
    missileOffset.add(makeMesh('missile_stage_collar', makeLatheProfile(stageBandPts, 18), matTrim));

    // 4 swept delta stabilizer fins (stay within rSiloInner clearance!)
    const finPts = [[0, 0], [0.40 * S, 0], [0.34 * S, 0.24 * S], [0, 0.68 * S]];
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.08 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.015 * S }));
    for (let fi = 0; fi < 4; fi++) {
        const ang = fi * Math.PI * 0.5 + Math.PI * 0.25;
        const fin = makeMesh(`missile_tail_fin_${fi + 1}`, finGeo, matSteel);
        fin.position.set(Math.cos(ang) * (L.rMissile * 0.82), 0.22 * S, Math.sin(ang) * (L.rMissile * 0.82));
        fin.rotation.y = -ang;
        missileOffset.add(fin);
    }
    finGeo.dispose();

    // ---- 5. Front Armored Vestibule (+Z) & Back Exhaust Deflector Manifold (-Z) ----
    const frontZ = L.bunkerD * 0.5;
    const vestibule = markNamedPart(makeMesh('silo_front_vestibule', makeRecessedPanel(1.56 * S, 1.54 * S, 0.44 * S, 0.16 * S, 0.24 * S, 0.04 * S), matSteel));
    vestibule.position.set(0, L.plinthH + 0.78 * S, frontZ + 0.12 * S);
    animGroup.add(vestibule);

    const doorCanopy = makeMesh('silo_entry_canopy', makeRoundedBox(1.88 * S, 0.18 * S, 0.62 * S, 0.04 * S, 2, 2.4), matArmor);
    doorCanopy.position.set(0, L.plinthH + 1.66 * S, frontZ + 0.24 * S);
    animGroup.add(doorCanopy);

    const entryStep = makeMesh('silo_entry_step', makeRoundedBox(1.76 * S, 0.16 * S, 0.48 * S, 0.03 * S, 1, 2.5), matConcrete);
    entryStep.position.set(0, L.plinthH + 0.08 * S, frontZ + 0.34 * S);
    animGroup.add(entryStep);

    const matPlaque = makeCanvasDecal('mat_silo_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#222831';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.trim;
        ctx2d.lineWidth = 12;
        ctx2d.strokeRect(14, 14, w - 28, h - 28);
        ctx2d.fillStyle = glowHex;
        ctx2d.fillRect(36, 36, 26, h - 72);
        ctx2d.fillStyle = '#F4F7FA';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('STRATEGIC SILO', w * 0.54, h * 0.52, w * 0.74);
    }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('silo_front_plaque', wallFront, matPlaque, [1.86 * S, 0.54 * S], {
        face: '+z', offsetUV: [0, 0.74 * S], surfaceOffset: 0.018 * S, parent: animGroup
    });

    // Twin front entry status lamps
    const lampGeo = makeRoundedBox(0.16 * S, 0.36 * S, 0.14 * S, 0.03 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const lamp = makeMesh(`silo_entry_lamp_${sx > 0 ? 'l' : 'r'}`, lampGeo, matGlow, false);
        lamp.position.set(sx * 0.94 * S, L.plinthH + 1.24 * S, frontZ + 0.24 * S);
        animGroup.add(lamp);
    }
    lampGeo.dispose();

    // Back-3/4 Exhaust Deflector Chutes & Heat-Sink Fins (-Z)
    const backZ = -(L.bunkerD * 0.5);
    const chuteGeo = makeRecessedPanel(1.36 * S, 1.16 * S, 0.42 * S, 0.14 * S, 0.22 * S, 0.035 * S, { upAxis: '-z' });
    const louverGeo = makeRoundedBox(1.02 * S, 0.10 * S, 0.22 * S, 0.02 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
        const cx = sx * (L.bunkerW * 0.24);
        const chute = markNamedPart(makeMesh(`silo_exhaust_chute_${sx > 0 ? 'l' : 'r'}`, chuteGeo, matSteel));
        chute.position.set(cx, L.plinthH + 0.96 * S, backZ - 0.14 * S);
        animGroup.add(chute);
        for (let li = 0; li < 3; li++) {
            const louv = makeMesh(`silo_exhaust_louver_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matTrim);
            louv.position.set(cx, L.plinthH + (0.68 + li * 0.28) * S, backZ - 0.24 * S);
            louv.rotation.x = 0.28;
            animGroup.add(louv);
        }
    }
    chuteGeo.dispose(); louverGeo.dispose();

    const powerBox = makeMesh('silo_rear_junction_box', makeRoundedBox(0.92 * S, 0.72 * S, 0.34 * S, 0.04 * S, 2, 2.4), matArmor);
    powerBox.position.set(0, L.plinthH + 2.02 * S, backZ - 0.10 * S);
    animGroup.add(powerBox);

    // ---- 6. Perimeter Corner Warning Beacons (Clamped Inside Plinth) ----
    const bolGeo = makeRoundedBox(0.32 * S, 0.62 * S, 0.32 * S, 0.05 * S, 1, 2.5);
    const bulbGeo = new THREE.SphereGeometry(0.12 * S, 10, 8);
    const bxOff = L.plinthW * 0.5 - 0.32 * S;
    const bzOff = L.plinthD * 0.5 - 0.32 * S;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const bol = makeMesh(`silo_beacon_bollard_${tag}`, bolGeo, matSteel);
            bol.position.set(sx * bxOff, L.plinthH + 0.28 * S, sz * bzOff);
            const bulb = makeMesh(`silo_beacon_bulb_${tag}`, bulbGeo, matGlow, false);
            bulb.position.set(sx * bxOff, L.plinthH + 0.66 * S, sz * bzOff);
            animGroup.add(bol, bulb);
        }
    }
    bolGeo.dispose(); bulbGeo.dispose();

    // ---- 7. Hero Asymmetry: Command Radar Bunker (+X) & Cryo-Fuel Stack (-X, -Z) ----
    if (hasCommandRadarAndGantry) {
        const cmdX = L.bunkerW * 0.5 + 0.12 * S;
        const cmdZ = 0.55 * S;
        const cmdBase = markNamedPart(makeMesh('silo_command_pod', bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, 1.56 * S, 1.72 * S, 0.08 * S, 2, 2.45, 0.94)), matArmor));
        cmdBase.position.set(cmdX, L.plinthH + 0.78 * S, cmdZ);
        animGroup.add(cmdBase);

        const cmdVisor = makeMesh('silo_command_visor', makeRoundedBox(0.68 * S, 0.38 * S, 0.14 * S, 0.03 * S, 1, 2.5), matGlass, false);
        cmdVisor.position.set(cmdX + 0.06 * S, L.plinthH + 1.12 * S, cmdZ + 0.84 * S);
        animGroup.add(cmdVisor);

        const cmdHud = makeMesh('silo_command_hud_strip', makeRoundedBox(0.54 * S, 0.12 * S, 0.06 * S, 0.015 * S, 1, 2.5), matGlow, false);
        cmdHud.position.set(cmdX + 0.06 * S, L.plinthH + 1.06 * S, cmdZ + 0.76 * S);
        animGroup.add(cmdHud);

        const radarPedestal = makeMesh('silo_radar_pedestal', makeRoundedBox(0.46 * S, 0.54 * S, 0.46 * S, 0.05 * S, 1, 2.5), matSteel);
        radarPedestal.position.set(cmdX, L.plinthH + 1.76 * S, cmdZ - 0.12 * S);
        animGroup.add(radarPedestal);

        // Rotating tracking radar dish
        const radarPivot = mountPivotAtLocal('radar_dish_pivot', animGroup, [cmdX, L.plinthH + 2.06 * S, cmdZ - 0.12 * S], {
            role: 'radar_scanner', kind: 'rigid_pivot', axes: ['y'],
            limitsDeg: { y: [-360, 360] }, idleMotion: { spinRpm: 8, spinAxis: 'y' }
        });
        const radarOffset = makeOffsetGroup(radarPivot, 'radar_dish_offset', { rot: [0.32, 0.35, 0], pos: [0, 0, 0] });

        const dishPts = [
            [0, -0.06 * S], [L.rDish * 0.42, -0.04 * S], [L.rDish * 0.84, 0.06 * S],
            [L.rDish, 0.16 * S], [L.rDish * 0.94, 0.20 * S],
            [L.rDish * 0.42, 0.04 * S], [0, 0.02 * S]
        ];
        const dishGeo = makeLatheProfile(dishPts, 18);
        dishGeo.rotateX(Math.PI * 0.5);
        const dishMesh = markNamedPart(makeMesh('silo_radar_dish', dishGeo, matMissile));
        dishMesh.position.set(0, 0.24 * S, 0.06 * S);
        radarOffset.add(dishMesh);

        makeStrutBetween('radar_feed_arm', [0, 0.24 * S, 0.06 * S], [0, 0.24 * S, 0.56 * S], 0.032 * S, matBrass, { parent: radarOffset, embed: 0.02 * S });
        const feedTip = makeMesh('radar_feed_tip', new THREE.SphereGeometry(0.08 * S, 8, 6), matGlow, false);
        feedTip.position.set(0, 0.24 * S, 0.58 * S);
        radarOffset.add(feedTip);

        // Asymmetric Cryo-Fuel Storage Tank & Pipe Manifold on opposite flank (-X, -Z)
        const tankX = -(L.bunkerW * 0.5 + 0.16 * S);
        const tankZ = -0.75 * S;
        const tankPts = [
            [0, 0], [L.rTank, 0], [L.rTank, 1.92 * S],
            [L.rTank * 0.82, 2.24 * S], [L.rTank * 0.34, 2.40 * S], [0, 2.42 * S]
        ];
        const fuelTank = markNamedPart(makeMesh('silo_cryo_fuel_tank', bakeConvexEdgeHighlight(makeLatheProfile(tankPts, 18)), matTrim));
        fuelTank.position.set(tankX, L.plinthH - 0.02 * S, tankZ);
        animGroup.add(fuelTank);

        const bandPts = [[0, -0.06 * S], [L.rTank * 1.07, -0.06 * S], [L.rTank * 1.07, 0.06 * S], [0, 0.06 * S]];
        const tankBandGeo = makeLatheProfile(bandPts, 18);
        for (const ty of [0.65 * S, 1.48 * S]) {
            const band = makeMesh(`silo_tank_band_${ty > S ? 'top' : 'bot'}`, tankBandGeo, matSteel);
            band.position.set(tankX, L.plinthH + ty, tankZ);
            animGroup.add(band);
        }
        tankBandGeo.dispose();

        // Twin cryo coolant pipes bridging tank cleanly into bunker wall
        for (const py of [0.85 * S, 1.65 * S]) {
            makeStrutBetween(`silo_cryo_pipe_${py > S ? 'hi' : 'lo'}`, [tankX + L.rTank * 0.72, L.plinthH + py, tankZ], [-(L.bunkerW * 0.42), L.plinthH + py, tankZ], 0.075 * S, matBrass, { parent: animGroup, embed: 0.04 * S });
        }
    }

    // ---- 8. Standard Hardware Sockets & Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, frontZ + 0.52 * S], [0, 0, 0], { accepts: ['character_npc', 'prop_small'] });
    addSocket('roof_mount', animGroup, [0, L.bunkerTopY + 0.14 * S, -(L.rSiloOuter + wallSpanZ * 0.42)], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('vfx_exhaust', missileOffset, [0, 0.06 * S, 0], [Math.PI, 0, 0], { accepts: ['vfx_thruster', 'vfx_impact'] });
    addSocket('vfx_muzzle', missileOffset, [0, L.missileH + 0.08 * S, 0], [-Math.PI * 0.5, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });

    addAutoCollider(animGroup, { name: 'col_silo_bunker', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(missileOffset, { name: 'col_silo_missile', type: 'capsule', parentNode: missileOffset, axis: 'y', layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}