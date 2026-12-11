// Asset: dungeon_spike_floor | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2m grid-locked modular dungeon floor trap with prismatic-slide forged steel spikes & arcane rune frame.

export const meta = {
    id: 'dungeon_spike_floor',
    name: 'Dungeon Spike Floor',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'spike_trap', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'trap', 'spike', 'modular', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_slate', options: ['crypt_slate', 'obsidian_forge', 'mossy_ruin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.46, step: 0.06 },
        spikeHeight: { type: 'number', group: 'proportion', default: 0.48, min: 0.36, max: 0.60, step: 0.06 },
        hasPressureFrame: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.8, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crypt Spike Trap', values: { colorway: 'crypt_slate', accentColor: '', slabDepth: 0.36, spikeHeight: 0.48, hasPressureFrame: true, openAmount: 0.8, nightMode: false } },
        compact_min: { label: 'Retracted Safe Floor', values: { colorway: 'crypt_slate', accentColor: '', slabDepth: 0.28, spikeHeight: 0.36, hasPressureFrame: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Obsidian Full Spikes', values: { colorway: 'obsidian_forge', accentColor: '', slabDepth: 0.46, spikeHeight: 0.60, hasPressureFrame: true, openAmount: 1.0, nightMode: false } },
        night_or_state: { label: 'Arcane Night Trap', values: { colorway: 'crypt_slate', accentColor: '#FF3B6B', slabDepth: 0.36, spikeHeight: 0.54, hasPressureFrame: true, openAmount: 0.8, nightMode: true } },
        alt_silhouette: { label: 'Mossy Ruin Spikes', values: { colorway: 'mossy_ruin', accentColor: '#3FB950', slabDepth: 0.40, spikeHeight: 0.42, hasPressureFrame: false, openAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['dungeon_arch_wall', 'dungeon_floor_tile', 'dungeon_pressure_plate', 'dungeon_iron_portcullis'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_slate', 'obsidian_forge', 'mossy_ruin'], 'crypt_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.28, 0.46, 0.36);
    const spikeHeight = clamp(options.spikeHeight, 0.36, 0.60, 0.48);
    const hasPressureFrame = options.hasPressureFrame !== undefined ? Boolean(options.hasPressureFrame) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, spikeHeight, hasPressureFrame, openAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        crypt_slate: { stone: '#68717E', trim: '#4A515E', pit: '#272C34', iron: '#363D47', steel: '#B8C4D0', brass: '#D4A24C', rune: '#FF9E2C' },
        obsidian_forge: { stone: '#3E424B', trim: '#2B2F37', pit: '#1B1E24', iron: '#2A2F38', steel: '#C2CCD8', brass: '#C98A3E', rune: '#FF3B6B' },
        mossy_ruin: { stone: '#5F6E64', trim: '#434F47', pit: '#262E29', iron: '#353C38', steel: '#AEB9B4', brass: '#B89B58', rune: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.crypt_slate;
    const runeHex = resolveHex(accentColor, pal.rune);

    const pitInner = 1.32;
    const pitDepth = Math.max(0.20, slabDepth - 0.08);
    const spikeTravel = Math.max(0.24, spikeHeight - 0.06);

    const L = strictLayout({
        tileSize: 2.0,
        slabDepth,
        subBaseH: slabDepth - pitDepth,
        pitInner,
        pitDepth,
        curbW: (2.0 - pitInner) * 0.5,
        grateY: -0.022,
        grateThick: 0.024,
        spikeHeight,
        spikeTravel,
        carriageH: 0.036,
        carriageRestY: -0.045 - spikeHeight,
        spikeSpacing: 0.38,
        rSpikeBase: 0.056,
        rCollarOuter: 0.088,
        rGuide: 0.020,
        rRivet: 0.018
    });

    const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
        color: pal.stone,
        roughness: 0.88,
        metalness: 0.02,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [-L.slabDepth, 0]
    });
    const matTrim = makeMat('mat_trap_trim', 'stone_mineral', {
        color: pal.trim,
        roughness: 0.84,
        metalness: 0.04,
        weathering: roleProfile.weatheringPreset,
        aoYRange: [-L.slabDepth, 0]
    });
    const matPit = makeMat('mat_trap_pit', 'stone_mineral', {
        color: pal.pit,
        roughness: 0.91,
        metalness: 0.02
    });
    const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
        color: pal.iron,
        roughness: 0.34,
        metalness: 0.54,
        hdrMetalness: 0.86,
        weathering: 'subtle'
    });
    const matSteel = makeMat('mat_trap_steel', 'metal_hardware', {
        color: pal.steel,
        roughness: 0.24,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_trap_rune', 'emissive_core', {
        color: runeHex,
        roughness: 0.12,
        metalness: 0.08,
        emissive: runeHex,
        emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.28,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalWarn = makeCanvasDecal('decal_trap_rune_seal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.42;
        ctx.strokeStyle = 'rgba(212, 162, 76, 0.92)';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(255, 158, 44, 0.88)';
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rad * 0.72);
        ctx.lineTo(cx + rad * 0.64, cy + rad * 0.48);
        ctx.lineTo(cx - rad * 0.64, cy + rad * 0.48);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = 'rgba(255, 224, 150, 0.95)';
        ctx.beginPath();
        ctx.arc(cx, cy + rad * 0.06, rad * 0.13, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.45,
        metalness: 0.15,
        dayEmissive: runeHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: runeHex,
        nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_slate;
        const r = rHex(applied.accentColor, p.rune);
        if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
        if (matByName.mat_trap_trim) matByName.mat_trap_trim.color.set(p.trim);
        if (matByName.mat_trap_pit) matByName.mat_trap_pit.color.set(p.pit);
        if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
        if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
        if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
        if (matByName.mat_trap_rune) {
            matByName.mat_trap_rune.color.set(r);
            setDayEmissive(matByName.mat_trap_rune, r, 0.28);
            setNightEmissive(matByName.mat_trap_rune, r, 1.55);
        }
        if (matByName.decal_trap_rune_seal) {
            setDayEmissive(matByName.decal_trap_rune_seal, r, 0.15);
            setNightEmissive(matByName.decal_trap_rune_seal, r, 1.15);
        }
    });

    // 1. Primary Massing: 2.000m Grid-Locked Sub-Base & 4 Flush Perimeter Stone Curbs (y = 0 top)
    const subBase = markNamedPart(makeMesh(
        'floor_sub_base',
        makeRoundedBox(L.tileSize, L.subBaseH, L.tileSize, 0.008, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] }),
        matPit
    ));
    subBase.position.set(0, -L.slabDepth + L.subBaseH * 0.5, 0);
    animGroup.add(subBase);

    const curbNSGeo = makeRoundedBox(L.tileSize, L.pitDepth, L.curbW, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const curbEWGeo = makeRoundedBox(L.curbW, L.pitDepth, L.pitInner, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    const curbCenterY = -L.pitDepth * 0.5;
    const curbOffset = L.pitInner * 0.5 + L.curbW * 0.5;

    for (const [sgn, tag] of [[1, 's'], [-1, 'n']]) {
        const curb = markNamedPart(makeMesh(`floor_curb_${tag}`, curbNSGeo, matStone));
        curb.position.set(0, curbCenterY, sgn * curbOffset);
        animGroup.add(curb);
    }
    for (const [sgn, tag] of [[1, 'e'], [-1, 'w']]) {
        const curb = markNamedPart(makeMesh(`floor_curb_${tag}`, curbEWGeo, matStone));
        curb.position.set(sgn * curbOffset, curbCenterY, 0);
        animGroup.add(curb);
    }
    curbNSGeo.dispose();
    curbEWGeo.dispose();

    // Chiseled corner & edge flagstones (inset strictly within |x|,|z| <= 0.96m)
    const cornerFlagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30, 0.022, 0.30, 0.012, 1, 2.5));
    const edgeFlagNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.020, 0.24, 0.010, 1, 2.5));
    const edgeFlagEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.020, 0.54, 0.010, 1, 2.5));

    let cornerIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            cornerIdx++;
            const flag = makeMesh(`corner_flagstone_${cornerIdx}`, cornerFlagGeo, matTrim);
            flag.position.set(sx * 0.80, -0.002, sz * 0.80);
            flag.rotation.set((rand() - 0.5) * 0.018, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.018);
            animGroup.add(flag);
        }
    }

    let decalHost = null;
    for (const [sgn, tag] of [[1, 's'], [-1, 'n']]) {
        const ef = makeMesh(`edge_flagstone_${tag}`, edgeFlagNSGeo, matStone);
        ef.position.set(0, -0.002, sgn * 0.82);
        ef.rotation.y = (rand() - 0.5) * 0.02;
        animGroup.add(ef);
        if (tag === 's') decalHost = ef;
    }
    for (const [sgn, tag] of [[1, 'e'], [-1, 'w']]) {
        const ef = makeMesh(`edge_flagstone_${tag}`, edgeFlagEWGeo, matStone);
        ef.position.set(sgn * 0.82, -0.002, 0);
        ef.rotation.y = (rand() - 0.5) * 0.02;
        animGroup.add(ef);
    }
    cornerFlagGeo.dispose();
    edgeFlagNSGeo.dispose();
    edgeFlagEWGeo.dispose();

    // 2. Secondary Massing: Recessed Pit Coping, Forged Iron Grate & 9 Spike Collars
    const copingNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitInner + 0.09, 0.032, 0.056, 0.008, 1, 2.6));
    const copingEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.032, L.pitInner - 0.02, 0.008, 1, 2.6));
    for (const [sgn, tag] of [[1, 's'], [-1, 'n']]) {
        const cp = makeMesh(`pit_coping_${tag}`, copingNSGeo, matTrim);
        cp.position.set(0, -0.008, sgn * (L.pitInner * 0.5 + 0.022));
        animGroup.add(cp);
    }
    for (const [sgn, tag] of [[1, 'e'], [-1, 'w']]) {
        const cp = makeMesh(`pit_coping_${tag}`, copingEWGeo, matTrim);
        cp.position.set(sgn * (L.pitInner * 0.5 + 0.022), -0.008, 0);
        animGroup.add(cp);
    }
    copingNSGeo.dispose();
    copingEWGeo.dispose();

    const grateFrameNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitInner, L.grateThick, 0.08, 0.008, 1, 2.6));
    const grateFrameEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08, L.grateThick, L.pitInner - 0.16, 0.008, 1, 2.6));
    for (const [sgn, tag] of [[1, 's'], [-1, 'n']]) {
        const gf = makeMesh(`grate_frame_${tag}`, grateFrameNSGeo, matIron);
        gf.position.set(0, L.grateY, sgn * (L.pitInner * 0.5 - 0.04));
        animGroup.add(gf);
    }
    for (const [sgn, tag] of [[1, 'e'], [-1, 'w']]) {
        const gf = makeMesh(`grate_frame_${tag}`, grateFrameEWGeo, matIron);
        gf.position.set(sgn * (L.pitInner * 0.5 - 0.04), L.grateY, 0);
        animGroup.add(gf);
    }
    grateFrameNSGeo.dispose();
    grateFrameEWGeo.dispose();

    // Offset X and Z grate crossbars in Y by 0.008m to guarantee zero coplanar Z-fighting
    const barXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pitInner - 0.12, L.grateThick, 0.068, 0.008, 1, 2.6));
    const barZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.grateThick - 0.004, L.pitInner - 0.12, 0.008, 1, 2.6));
    for (const [idx, zPos] of [[-0.19, 1], [0.19, 2]].map((p, i) => [i + 1, p[0]])) {
        const bx = makeMesh(`grate_bar_x_${idx}`, barXGeo, matIron);
        bx.position.set(0, L.grateY, zPos);
        animGroup.add(bx);
    }
    for (const [idx, xPos] of [[-0.19, 1], [0.19, 2]].map((p, i) => [i + 1, p[0]])) {
        const bz = makeMesh(`grate_bar_z_${idx}`, barZGeo, matIron);
        bz.position.set(xPos, L.grateY - 0.008, 0);
        animGroup.add(bz);
    }
    barXGeo.dispose();
    barZGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.060, -0.016],
        [L.rCollarOuter, -0.016],
        [L.rCollarOuter, 0.006],
        [0.072, 0.016],
        [0.060, 0.012],
        [0.060, -0.016]
    ], 8, null, 35));

    const gridCoords = [-L.spikeSpacing, 0, L.spikeSpacing];
    let collarIdx = 0;
    for (const gx of gridCoords) {
        for (const gz of gridCoords) {
            collarIdx++;
            const collar = makeMesh(`spike_collar_${collarIdx}`, collarGeo, matIron);
            collar.position.set(gx, L.grateY + 0.006, gz);
            collar.rotation.y = Math.PI * 0.125;
            animGroup.add(collar);
        }
    }
    collarGeo.dispose();

    // Subtle arcane underglow bar seated on pit floor (<= 10% accent budget)
    const pitGlow = makeMesh('pit_glow_core', makeRoundedBox(0.46, 0.016, 0.46, 0.006, 1, 2.4), matRune, false);
    pitGlow.position.set(0, -L.pitDepth + 0.008, 0);
    animGroup.add(pitGlow);

    // 3. Prismatic-Slide Spike Carriage Rig (drawer_spike_pivot -> spike_slide_offset)
    const spikePivot = markNamedPart(mountPivotAtLocal('drawer_spike_pivot', animGroup, [0, L.carriageRestY, 0], {
        role: 'spike_trap_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.spikeTravel] },
        defaultOpenRatio: openAmount
    }));
    const spikeOff = makeOffsetGroup(spikePivot, 'spike_slide_offset', [0, 0, 0], [0, openAmount * L.spikeTravel, 0]);

    const carriagePlate = markNamedPart(makeMesh(
        'spike_carriage_plate',
        makeRoundedBox(L.pitInner - 0.14, L.carriageH, L.pitInner - 0.14, 0.010, 1, 2.5),
        matIron
    ));
    carriagePlate.position.set(0, L.carriageH * 0.5, 0);
    spikeOff.add(carriagePlate);

    const guideRodGeo = new THREE.CylinderGeometry(L.rGuide, L.rGuide, 0.18, 8);
    let guideIdx = 0;
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            guideIdx++;
            const rod = makeMesh(`carriage_guide_${guideIdx}`, guideRodGeo, matBrass);
            rod.position.set(sx * 0.50, 0.09, sz * 0.50);
            spikeOff.add(rod);
        }
    }
    guideRodGeo.dispose();

    // 9 Sculpted Faceted Steel Spikes (watertight closed lathe profiles)
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0.0, 0.0],
        [L.rSpikeBase, 0.0],
        [L.rSpikeBase, 0.045],
        [L.rSpikeBase * 0.78, 0.068],
        [L.rSpikeBase * 0.62, L.spikeHeight * 0.52],
        [L.rSpikeBase * 0.34, L.spikeHeight * 0.80],
        [0.0, L.spikeHeight]
    ], 8, null, 20)));
    const spikeBandGeo = new THREE.CylinderGeometry(L.rSpikeBase * 0.86, L.rSpikeBase * 0.92, 0.024, 8);

    let spikeIdx = 0;
    for (const gx of gridCoords) {
        for (const gz of gridCoords) {
            spikeIdx++;
            const spike = markNamedPart(makeMesh(`spike_blade_${spikeIdx}`, spikeGeo, matSteel));
            spike.position.set(gx, L.carriageH - 0.008, gz);
            spike.rotation.y = spikeIdx * 0.39;
            spikeOff.add(spike);

            const band = makeMesh(`spike_ferrule_${spikeIdx}`, spikeBandGeo, matBrass);
            band.position.set(gx, L.carriageH + 0.032, gz);
            spikeOff.add(band);
        }
    }
    spikeGeo.dispose();
    spikeBandGeo.dispose();

    // 4. Tertiary Massing: Conditional Pressure-Trigger Frame, Rivets & Corner Rune Studs
    if (hasPressureFrame) {
        const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.024, 0.20, 0.010, 1, 2.6));
        const rivetGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet * 1.12, 0.016, 8);
        const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.084, 0.022, 0.084, 0.008, 1, 2.5));
        const runeGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.032, 0));

        let brkIdx = 0;
        let rivIdx = 0;
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                brkIdx++;
                const bx = sx * 0.72;
                const bz = sz * 0.72;
                const brk = markNamedPart(makeMesh(`pressure_corner_bracket_${brkIdx}`, cornerBracketGeo, matIron));
                brk.position.set(bx, 0.012, bz);
                animGroup.add(brk);

                const bezel = makeMesh(`rune_bezel_${brkIdx}`, bezelGeo, matBrass);
                bezel.position.set(bx, 0.024, bz);
                animGroup.add(bezel);

                const gem = markNamedPart(makeMesh(`rune_gem_${brkIdx}`, runeGemGeo, matRune, false));
                gem.position.set(bx, 0.036, bz);
                gem.scale.set(1.0, 0.55, 1.0);
                animGroup.add(gem);

                for (const [rx, rz] of [[sx * 0.072, -sz * 0.072], [-sx * 0.072, sz * 0.072]]) {
                    rivIdx++;
                    const riv = makeMesh(`bracket_rivet_${rivIdx}`, rivetGeo, matBrass);
                    riv.position.set(bx + rx, 0.026, bz + rz);
                    animGroup.add(riv);
                }
            }
        }
        cornerBracketGeo.dispose();
        rivetGeo.dispose();
        bezelGeo.dispose();
        runeGemGeo.dispose();

        const triggerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42, 0.018, 0.052, 0.008, 1, 2.6));
        for (const [sgn, tag] of [[1, 's'], [-1, 'n']]) {
            const tb = markNamedPart(makeMesh(`pressure_trigger_bar_${tag}`, triggerBarGeo, matBrass));
            tb.position.set(0, 0.008, sgn * 0.71);
            animGroup.add(tb);
        }
        triggerBarGeo.dispose();
    }

    if (decalHost) {
        mountSurfaceDecal('decal_trap_warning_seal', decalHost, decalWarn, [0.18, 0.18], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // 5. Modular 2m Snap Sockets & Analytical Colliders
    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_front', animGroup, [0, 0, 1.0], [0, 0, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('snap_back', animGroup, [0, 0, -1.0], [0, Math.PI, 0], { accepts: ['modular_wall', 'prop_small'] });
    addSocket('top_stack', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });

    addCollider({
        name: 'col_floor_slab',
        type: 'box',
        parentNode: animGroup,
        center: [0, -L.slabDepth * 0.5, 0],
        halfExtents: [1.0, L.slabDepth * 0.5, 1.0],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_spike_hazard',
        type: 'box',
        parentNode: spikeOff,
        center: [0, L.carriageH + L.spikeHeight * 0.5, 0],
        halfExtents: [0.46, L.spikeHeight * 0.5, 0.46],
        layer: 'mechanism'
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