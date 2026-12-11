// Asset: smashable_rune_floor | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// 2.0m grid-locked top-center breakable dungeon rune floor tile with 4 hinged fracture slabs and recessed arcane pit.

export const meta = {
    id: 'smashable_rune_floor',
    name: 'Smashable Rune Floor',
    pack: 'dungeon_module',
    archetype: 'modular_2m_kit',
    rigClass: 'hinge_mechanism',
    pivot: 'top-center',
    shading: 'hybrid',
    gridSnap: 2.0,
    placement: { surface: 'floor', clearanceRadius: 1.0, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['modular_2m_snap', 'breakable_floor', 'arcane_rune_trap', 'tiling_floor'],
    sceneTags: ['dungeon', 'floor', 'modular', 'rune', 'smashable', 'trap', 'arcane', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 42, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_arcane', options: ['obsidian_arcane', 'crypt_slate', 'sandstone_tomb'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        slabDepth: { type: 'number', group: 'proportion', default: 0.36, min: 0.28, max: 0.44, step: 0.04 },
        cornerBolsters: { type: 'boolean', group: 'structure', default: true },
        smashAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Arcane Rune Floor', values: { colorway: 'obsidian_arcane', accentColor: '', slabDepth: 0.36, cornerBolsters: true, smashAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Shallow Bare Tile', values: { colorway: 'crypt_slate', accentColor: '', slabDepth: 0.28, cornerBolsters: false, smashAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Deep Smashed Tomb', values: { colorway: 'sandstone_tomb', accentColor: '', slabDepth: 0.44, cornerBolsters: true, smashAmount: 0.8, nightMode: false } },
        night_or_state: { label: 'Lit Fissure Night', values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', slabDepth: 0.32, cornerBolsters: true, smashAmount: 0.4, nightMode: true } },
        alt_silhouette: { label: 'Cracked Crimson Trap', values: { colorway: 'crypt_slate', accentColor: '#FF3B6B', slabDepth: 0.40, cornerBolsters: false, smashAmount: 0.6, nightMode: false } }
    },
    relatedAssets: ['golden_dungeon_arch_wall', 'stylized_treasure_chest', 'golden_arcane_vortex_rune', 'dungeon_spike_pit_tile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeBeveledExtrude, makeFaceted, makeCanvasDecal,
        mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_arcane', 'crypt_slate', 'sandstone_tomb'], 'obsidian_arcane');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const slabDepth = clamp(options.slabDepth, 0.28, 0.44, 0.36);
    const cornerBolsters = options.cornerBolsters !== undefined ? Boolean(options.cornerBolsters) : true;
    const smashAmount = clamp(options.smashAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, slabDepth, cornerBolsters, smashAmount, nightMode });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        obsidian_arcane: { stone: '#4E5563', slab: '#646D7E', trim: '#393F4B', pit: '#232730', iron: '#343A44', brass: '#D4A24C', rune: '#00E5FF' },
        crypt_slate: { stone: '#68717E', slab: '#7C8694', trim: '#4A515E', pit: '#2A2F38', iron: '#323842', brass: '#C99B52', rune: '#FF9E2C' },
        sandstone_tomb: { stone: '#B99C73', slab: '#CDB38C', trim: '#8A704E', pit: '#463827', iron: '#3A3E46', brass: '#DFB054', rune: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        tileW: 2.0,
        slabDepth,
        borderW: 0.28,
        pitHalf: 0.72,
        pitW: 1.44,
        slabThick: 0.084,
        hingeY: 0.042,
        rKeystone: 0.272,
        slabZStart: 0.014,
        slabZEnd: 0.438,
        slabHalfOuter: 0.692,
        slabHalfInner: 0.262,
        pitFloorH: 0.045,
        cornerBolsters
    });

    const aoRange = [-L.slabDepth, 0];
    const matStone = makeMat('mat_rune_floor_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.89, metalness: 0.02, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset
    });
    const matSlab = makeMat('mat_rune_floor_slab', 'stone_mineral', {
        color: pal.slab, roughness: 0.85, metalness: 0.03, aoYRange: aoRange,
        weathering: roleProfile.weatheringPreset
    });
    const matTrim = makeMat('mat_rune_floor_trim', 'stone_mineral', {
        color: pal.trim, roughness: 0.80, metalness: 0.05, aoYRange: aoRange
    });
    const matPit = makeMat('mat_rune_floor_pit', 'stone_mineral', {
        color: pal.pit, roughness: 0.92, metalness: 0.02
    });
    const matIron = makeMat('mat_rune_floor_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBrass = makeMat('mat_rune_floor_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
    });
    const matRune = makeMat('mat_rune_floor_glow', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.08,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.45,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });
    registerMaterialEffect(matRune, { pulseHz: 0.85, pulseAmpRange: [0.78, 1.32] });

    const matRuneDecal = makeCanvasDecal('mat_rune_sigil_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.clearRect(0, 0, w, h);

        ctx.strokeStyle = runeHex;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
            const px = cx + Math.cos(a) * r * 0.78;
            const py = cy + Math.sin(a) * r * 0.78;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.lineWidth = 6;
        for (let i = 0; i < 4; i++) {
            const a = (i / 4) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.24, cy + Math.sin(a) * r * 0.24);
            ctx.lineTo(cx + Math.cos(a) * r * 0.96, cy + Math.sin(a) * r * 0.96);
            ctx.stroke();
        }

        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.26);
        ctx.lineTo(cx + r * 0.20, cy);
        ctx.lineTo(cx, cy + r * 0.26);
        ctx.lineTo(cx - r * 0.20, cy);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#141820';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx - r * 0.65, cy - r * 0.35);
        ctx.lineTo(cx - r * 0.12, cy - r * 0.06);
        ctx.lineTo(cx + r * 0.18, cy + r * 0.12);
        ctx.lineTo(cx + r * 0.62, cy + r * 0.44);
        ctx.stroke();
    }, {
        size: 512, clipCircle: true, transparent: true, roughness: 0.22, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.40,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.40,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
        const glow = rHex(applied.accentColor, p.rune);
        if (matByName.mat_rune_floor_stone) matByName.mat_rune_floor_stone.color.set(p.stone);
        if (matByName.mat_rune_floor_slab) matByName.mat_rune_floor_slab.color.set(p.slab);
        if (matByName.mat_rune_floor_trim) matByName.mat_rune_floor_trim.color.set(p.trim);
        if (matByName.mat_rune_floor_pit) matByName.mat_rune_floor_pit.color.set(p.pit);
        if (matByName.mat_rune_floor_brass) matByName.mat_rune_floor_brass.color.set(p.brass);
        if (matByName.mat_rune_floor_glow) {
            matByName.mat_rune_floor_glow.color.set(glow);
            setDayEmissive(matByName.mat_rune_floor_glow, glow, 0.45);
            setNightEmissive(matByName.mat_rune_floor_glow, glow, 1.65);
        }
        if (matByName.mat_rune_sigil_decal) {
            setDayEmissive(matByName.mat_rune_sigil_decal, glow, 0.40);
            setNightEmissive(matByName.mat_rune_sigil_decal, glow, 1.55);
        }
    });

    const frameGroup = makeGroup('floor_perimeter_frame');
    animGroup.add(frameGroup);

    const ewBeamGeo = makeRoundedBox(L.borderW, L.slabDepth, L.tileW, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'e' : 'w';
        const beam = markNamedPart(makeMesh(`floor_border_${tag}`, ewBeamGeo, matStone));
        beam.position.set(sgn * (L.tileW * 0.5 - L.borderW * 0.5), -L.slabDepth * 0.5, 0);
        frameGroup.add(beam);
    }
    ewBeamGeo.dispose();

    const nsBeamGeo = makeRoundedBox(L.pitW, L.slabDepth, L.borderW, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x', 'z'] });
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 's' : 'n';
        const beam = markNamedPart(makeMesh(`floor_border_${tag}`, nsBeamGeo, matStone));
        beam.position.set(0, -L.slabDepth * 0.5, sgn * (L.tileW * 0.5 - L.borderW * 0.5));
        frameGroup.add(beam);
    }
    nsBeamGeo.dispose();

    const trimStripNSGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.54, 0.016, 0.16, 0.006, 1, 2.5));
    const trimStripEWGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.016, 0.54, 0.006, 1, 2.5));
    for (const sgn of [-1, 1]) {
        for (const side of [-1, 1]) {
            const capNS = makeMesh(`border_ashlar_ns_${sgn > 0 ? 's' : 'n'}_${side > 0 ? 'e' : 'w'}`, trimStripNSGeo, matTrim);
            capNS.position.set(side * 0.34, -0.004, sgn * 0.85);
            frameGroup.add(capNS);

            const capEW = makeMesh(`border_ashlar_ew_${sgn > 0 ? 'e' : 'w'}_${side > 0 ? 's' : 'n'}`, trimStripEWGeo, matTrim);
            capEW.position.set(sgn * 0.85, -0.004, side * 0.34);
            frameGroup.add(capEW);
        }
    }
    trimStripNSGeo.dispose();
    trimStripEWGeo.dispose();

    const pitFloor = markNamedPart(makeMesh('pit_bed_slab', makeRoundedBox(L.pitW + 0.04, L.pitFloorH, L.pitW + 0.04, 0.008, 1, 2.6), matPit));
    pitFloor.position.set(0, -L.slabDepth + L.pitFloorH * 0.5, 0);
    frameGroup.add(pitFloor);

    const ledgeNSGeo = makeRoundedBox(L.pitW - 0.02, 0.055, 0.07, 0.008, 1, 2.5);
    const ledgeEWGeo = makeRoundedBox(0.07, 0.055, L.pitW - 0.16, 0.008, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const ledgeNS = makeMesh(`pit_ledge_${sgn > 0 ? 's' : 'n'}`, ledgeNSGeo, matTrim);
        ledgeNS.position.set(0, -L.slabThick - 0.028, sgn * (L.pitHalf - 0.032));
        frameGroup.add(ledgeNS);

        const ledgeEW = makeMesh(`pit_ledge_${sgn > 0 ? 'e' : 'w'}`, ledgeEWGeo, matTrim);
        ledgeEW.position.set(sgn * (L.pitHalf - 0.032), -L.slabThick - 0.028, 0);
        frameGroup.add(ledgeEW);
    }
    ledgeNSGeo.dispose();
    ledgeEWGeo.dispose();

    const rebarGeo = makeRoundedBox(0.46, 0.026, 0.034, 0.006, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const bar = makeMesh(`pit_broken_rebar_${i + 1}`, rebarGeo, matIron);
        bar.position.set(Math.cos(a) * 0.54, -L.slabDepth + L.pitFloorH + 0.055, Math.sin(a) * 0.54);
        bar.rotation.y = -a;
        bar.rotation.z = 0.14;
        frameGroup.add(bar);
    }
    rebarGeo.dispose();

    const pitCollar = makeMesh('pit_conduit_collar', makeBeveledExtrude([
        [-0.22, -0.09], [-0.09, -0.22], [0.09, -0.22], [0.22, -0.09],
        [0.22, 0.09], [0.09, 0.22], [-0.09, 0.22], [-0.22, 0.09]
    ], 0.036, 0.008, { axis: 'z', cornerRadius: 0.01 }), matBrass);
    pitCollar.rotation.x = Math.PI * 0.5;
    pitCollar.position.set(0, -L.slabDepth + L.pitFloorH + 0.016, 0);
    frameGroup.add(pitCollar);

    const pitCrystal = markNamedPart(makeMesh('pit_arcane_crystal', makeFaceted(new THREE.OctahedronGeometry(0.115, 0)), matRune, false));
    pitCrystal.scale.set(1.15, 0.55, 1.15);
    pitCrystal.position.set(0, -L.slabDepth + L.pitFloorH + 0.048, 0);
    frameGroup.add(pitCrystal);

    const slabPts = [
        [-L.slabHalfOuter, L.slabZStart],
        [L.slabHalfOuter, L.slabZStart],
        [L.slabHalfInner, L.slabZEnd],
        [-L.slabHalfInner, L.slabZEnd]
    ];
    const slabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, L.slabThick, 0.011, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }));
    const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.048, 0.056, 0.008, 1, 2.5));
    const runeStripGeo = makeRoundedBox(0.032, 0.012, 0.30, 0.004, 1, 2.4);
    const slabRibGeo = makeRoundedBox(0.32, 0.014, 0.042, 0.005, 1, 2.5);

    const maxTiltRad = 0.44;
    const tiltAng = smashAmount * maxTiltRad;
    const quadrantDefs = [
        { pivotName: 'lid_pivot', tag: 'n', pos: [0, -L.hingeY, -L.pitHalf], orientY: 0, axes: ['x'], limitsDeg: { x: [0, 72] }, rotOff: [tiltAng, 0, 0] },
        { pivotName: 'slab_front_pivot', tag: 's', pos: [0, -L.hingeY, L.pitHalf], orientY: Math.PI, axes: ['x'], limitsDeg: { x: [-72, 0] }, rotOff: [-tiltAng * 0.92, 0, 0] },
        { pivotName: 'door_r_pivot', tag: 'w', pos: [-L.pitHalf, -L.hingeY, 0], orientY: Math.PI * 0.5, axes: ['z'], limitsDeg: { z: [-72, 0] }, rotOff: [0, 0, -tiltAng * 1.05] },
        { pivotName: 'door_l_pivot', tag: 'e', pos: [L.pitHalf, -L.hingeY, 0], orientY: -Math.PI * 0.5, axes: ['z'], limitsDeg: { z: [0, 72] }, rotOff: [0, 0, tiltAng * 0.96] }
    ];

    for (const q of quadrantDefs) {
        const pvt = markNamedPart(mountPivotAtLocal(q.pivotName, animGroup, q.pos, {
            role: 'fracture_slab_hinge', kind: 'rigid_pivot', order: 'XYZ',
            axes: q.axes, limitsDeg: q.limitsDeg, defaultOpenRatio: smashAmount
        }));
        const off = makeOffsetGroup(pvt, `slab_${q.tag}_smash_offset`, { rot: q.rotOff });
        const orient = makeGroup(`slab_${q.tag}_orient`);
        orient.rotation.y = q.orientY;
        off.add(orient);

        const slabMesh = markNamedPart(makeMesh(`fracture_slab_${q.tag}`, slabGeo, matSlab));
        slabMesh.rotation.x = Math.PI * 0.5;
        orient.add(slabMesh);

        const knuckle = makeMesh(`slab_hinge_knuckle_${q.tag}`, hingeKnuckleGeo, matIron);
        knuckle.position.set(0, -0.008, 0.012);
        orient.add(knuckle);

        const runeInlay = makeMesh(`slab_rune_inlay_${q.tag}`, runeStripGeo, matRune, false);
        runeInlay.position.set(0, L.slabThick * 0.5 - 0.002, 0.245);
        orient.add(runeInlay);

        const rib = makeMesh(`slab_chiseled_rib_${q.tag}`, slabRibGeo, matTrim);
        rib.position.set(0, L.slabThick * 0.5 + 0.002, 0.095);
        orient.add(rib);
    }
    slabGeo.dispose();
    hingeKnuckleGeo.dispose();
    runeStripGeo.dispose();
    slabRibGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, -L.hingeY, 0], {
        role: 'energy_core', kind: 'prismatic_slide', order: 'XYZ',
        axes: ['y'], limitsMeters: { y: [-0.20, 0] }, defaultOpenRatio: smashAmount
    }));
    const coreOff = makeOffsetGroup(corePivot, 'core_smash_offset', {
        rot: [smashAmount * 0.14, 0, -smashAmount * 0.10],
        pos: [0, -smashAmount * 0.16, 0]
    });

    const octPts = [];
    for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        octPts.push([Math.cos(a) * L.rKeystone, Math.sin(a) * L.rKeystone]);
    }
    const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.slabThick, 0.012, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 }));
    const keystoneMesh = markNamedPart(makeMesh('rune_keystone_core', keystoneGeo, matSlab));
    keystoneMesh.rotation.x = Math.PI * 0.5;
    coreOff.add(keystoneMesh);
    keystoneGeo.dispose();

    const bezelGeo = new THREE.TorusGeometry(L.rKeystone * 0.78, 0.013, 8, 24);
    const bezelMesh = makeMesh('keystone_brass_bezel', bezelGeo, matBrass);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(0, L.slabThick * 0.5 + 0.002, 0);
    coreOff.add(bezelMesh);
    bezelGeo.dispose();

    const studGeo = new THREE.CylinderGeometry(0.016, 0.019, 0.016, 8);
    for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
        const stud = makeMesh(`keystone_rune_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * (L.rKeystone * 0.80), L.slabThick * 0.5 + 0.005, Math.sin(a) * (L.rKeystone * 0.80));
        coreOff.add(stud);
    }
    studGeo.dispose();

    mountSurfaceDecal('rune_sigil_decal', keystoneMesh, matRuneDecal, [0.40, 0.40], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: coreOff
    });

    if (L.cornerBolsters) {
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.028, 0.22, 0.009, 1, 2.5));
        const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.042, 0.11, 0.010, 1, 2.4));
        const rivetGeo = new THREE.CylinderGeometry(0.015, 0.018, 0.018, 8);
        const corners = [[-1, -1, 'nw'], [1, -1, 'ne'], [-1, 1, 'sw'], [1, 1, 'se']];
        for (const [sx, sz, tag] of corners) {
            const clasp = markNamedPart(makeMesh(`corner_iron_clasp_${tag}`, claspGeo, matIron));
            clasp.position.set(sx * 0.84, 0.004, sz * 0.84);
            frameGroup.add(clasp);

            const boss = makeMesh(`corner_ward_boss_${tag}`, bossGeo, matTrim);
            boss.position.set(sx * 0.84, 0.022, sz * 0.84);
            frameGroup.add(boss);

            for (const [ri, rx, rz] of [[1, 0.76, 0.90], [2, 0.90, 0.76]]) {
                const rivet = makeMesh(`corner_rivet_${tag}_${ri}`, rivetGeo, matBrass);
                rivet.position.set(sx * rx, 0.020, sz * rz);
                frameGroup.add(rivet);
            }
        }
        claspGeo.dispose();
        bossGeo.dispose();
        rivetGeo.dispose();
    }

    addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
    addSocket('top_stack', coreOff, [0, L.slabThick * 0.5, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('interior_socket', animGroup, [0, -L.slabDepth + L.pitFloorH + 0.02, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });

    addAutoCollider(frameGroup, { name: 'col_floor_frame', type: 'box', parentNode: animGroup, layer: 'architecture' });
    addAutoCollider(keystoneMesh, { name: 'col_rune_core', type: 'box', parentNode: coreOff, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}