// Asset: executive_wave_pendulum | Pack: fintech_business | OpenPoly3D V1.0 Recipe
// Blueprint: Executive kinetic wave pendulum with walnut/metal plinth, twin A-frame gantries,
// graduated V-wire pendulum array, magnetic starter bar, and recessed LED phase trough.

export const meta = {
    id: 'executive_wave_pendulum',
    name: 'Executive Wave Pendulum',
    pack: 'fintech_business',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'kinetic_sculpture', 'desk_ornament'],
    sceneTags: ['executive', 'pendulum', 'wave', 'kinetic', 'office', 'business', 'walnut', 'brass'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'obsidian_chrome', 'ivory_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        pendulumCount: { type: 'number', group: 'structure', default: 9, min: 5, max: 11, step: 2 },
        wavePhase: { type: 'number', group: 'state', default: 0.35, min: 0.0, max: 1.0, step: 0.05 },
        hasStarterBar: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Walnut & Brass Executive',
            values: { colorway: 'walnut_brass', accentColor: '', pendulumCount: 9, wavePhase: 0.35, hasStarterBar: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Obsidian 5-Bob',
            values: { colorway: 'obsidian_chrome', accentColor: '', pendulumCount: 5, wavePhase: 0.15, hasStarterBar: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Ivory 11-Bob',
            values: { colorway: 'ivory_gold', accentColor: '', pendulumCount: 11, wavePhase: 0.65, hasStarterBar: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Night Telemetry Obsidian',
            values: { colorway: 'obsidian_chrome', accentColor: '#00E5FF', pendulumCount: 9, wavePhase: 0.5, hasStarterBar: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Minimalist 7-Bob Open',
            values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', pendulumCount: 7, wavePhase: 0.85, hasStarterBar: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['executive_desk_globe', 'kinetic_gyro_sculpture', 'smart_ticker_display', 'minimal_desk_chronometer'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'obsidian_chrome', 'ivory_gold'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawCount = clampInt(options.pendulumCount, 5, 11, 9);
    const pendulumCount = rawCount % 2 === 0 ? Math.min(11, rawCount + 1) : rawCount;
    const wavePhase = clamp(options.wavePhase, 0.0, 1.0, 0.35);
    const hasStarterBar = options.hasStarterBar !== undefined ? Boolean(options.hasStarterBar) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, pendulumCount, wavePhase, hasStarterBar, nightMode, scale: S });

    const PALETTES = {
        walnut_brass: {
            plinth: '#6E4726',
            velvet: '#2A2320',
            frame: '#3A414A',
            bob: '#D4A24C',
            wire: '#B8C4D0',
            glow: '#FF9E2C'
        },
        obsidian_chrome: {
            plinth: '#262B34',
            velvet: '#171B22',
            frame: '#434C59',
            bob: '#C8D3DF',
            wire: '#A8B6C4',
            glow: '#00E5FF'
        },
        ivory_gold: {
            plinth: '#E6DDD0',
            velvet: '#3B2C2A',
            frame: '#5C5148',
            bob: '#DDB159',
            wire: '#C6BFA8',
            glow: '#FFB347'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        pendulumCount,
        plinthW: 1.12 * S,
        plinthH: 0.145 * S,
        plinthD: 0.54 * S,
        footH: 0.022 * S,
        troughW: 0.88 * S,
        troughH: 0.042 * S,
        troughD: 0.30 * S,
        archHalfW: 0.48 * S,
        archFootSpreadZ: 0.175 * S,
        beamCenterY: 0.96 * S,
        beamH: 0.056 * S,
        beamD: 0.135 * S,
        beamPivotY: 0.932 * S,
        arrayHalfW: 0.38 * S,
        lenMin: 0.42 * S,
        lenMax: 0.64 * S,
        rBob: 0.035 * S,
        rWire: 0.0042 * S,
        wireSpreadZ: 0.054 * S,
        rCollar: 0.015 * S,
        rBolt: 0.012 * S
    });

    const plinthBaseY = L.footH;
    const plinthTopY = plinthBaseY + L.plinthH;
    const beamTopY = L.beamCenterY + L.beamH * 0.5;

    const matPlinth = makeMat('mat_plinth_body', 'wood_natural', {
        color: pal.plinth, roughness: 0.70, metalness: 0.04,
        microKind: colorway === 'walnut_brass' ? 'wood' : 'leather'
    });
    const matVelvet = makeMat('mat_trough_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.90, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
        color: '#23272E', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matFrame = makeMat('mat_frame_metal', 'metal_hardware', {
        color: pal.frame, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal'
    });
    const matBob = makeMat('mat_bob_brass', 'primary_surface', {
        color: pal.bob, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94, hdrClearcoat: 0.55
    });
    const matWire = makeMat('mat_wire_steel', 'metal_hardware', {
        color: pal.wire, roughness: 0.24, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlass = makeMat('mat_diffuser_glass', 'glass_clear', {
        color: '#D8EEF8', roughness: 0.12, metalness: 0.10,
        transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_led_strip', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_plinth_body) matByName.mat_plinth_body.color.set(p.plinth);
        if (matByName.mat_trough_velvet) matByName.mat_trough_velvet.color.set(p.velvet);
        if (matByName.mat_frame_metal) matByName.mat_frame_metal.color.set(p.frame);
        if (matByName.mat_bob_brass) matByName.mat_bob_brass.color.set(p.bob);
        if (matByName.mat_wire_steel) matByName.mat_wire_steel.color.set(p.wire);
        if (matByName.mat_led_strip) {
            matByName.mat_led_strip.color.set(g);
            setDayEmissive(matByName.mat_led_strip, g, 0.25);
            setNightEmissive(matByName.mat_led_strip, g, 1.45);
        }
    });

    // 1. Plinth, Leveling Feet & Recessed Velvet Wave Trough
    const footGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.048 * S, 0.008 * S], [0.042 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
    ], 12);
    const footRingGeo = makeLatheProfile([
        [0, 0], [0.052 * S, 0], [0.052 * S, 0.009 * S], [0.046 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.plinthW * 0.42);
            const fz = sz * (L.plinthD * 0.38);
            const foot = makeMesh(`plinth_foot_${tag}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            const ring = makeMesh(`plinth_foot_ring_${tag}`, footRingGeo, matBob);
            ring.position.set(fx, L.footH - 0.004 * S, fz);
            animGroup.add(foot, ring);
        }
    }
    footGeo.dispose();
    footRingGeo.dispose();

    const plinth = markNamedPart(makeMesh(
        'pendulum_plinth',
        makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, 3, roleProfile.smoothness),
        matPlinth
    ));
    plinth.position.set(0, plinthBaseY + L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    const trough = markNamedPart(makeMesh(
        'pendulum_wave_trough',
        makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.030 * S, 0.024 * S, 0.007 * S, { upAxis: '+y' }),
        matVelvet
    ));
    trough.position.set(0, plinthTopY + 0.012 * S, 0);
    animGroup.add(trough);

    const troughFloorY = plinthTopY + 0.012 * S + L.troughH * 0.5 - 0.024 * S;
    const ledBar = makeMesh(
        'trough_led_strip',
        makeRoundedBox(L.troughW * 0.84, 0.012 * S, 0.026 * S, 0.004 * S, 2, 2.4),
        matGlow,
        false
    );
    ledBar.position.set(0, troughFloorY + 0.005 * S, 0);
    const diffuserGlass = makeMesh(
        'trough_led_diffuser',
        makeRoundedBox(L.troughW * 0.87, 0.010 * S, 0.042 * S, 0.003 * S, 2, 2.4),
        matGlass,
        false
    );
    diffuserGlass.position.set(0, troughFloorY + 0.014 * S, 0);
    animGroup.add(ledBar, diffuserGlass);

    // Front Executive Plaque (mounted cleanly via mountOnBounds + mountSurfaceDecal)
    const plaqueHousing = markNamedPart(makeMesh(
        'executive_plaque_bezel',
        makeRoundedBox(0.38 * S, 0.088 * S, 0.034 * S, 0.010 * S, 2, 2.55),
        matBob
    ));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_executive_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#151922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        for (let i = 0; i <= 40; i++) {
            const u = i / 40;
            const x = 32 + u * 130;
            const y = h * 0.5 + Math.sin(u * Math.PI * 3) * (h * 0.24);
            if (i === 0) ctx2d.moveTo(x, y);
            else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
        ctx2d.fillStyle = '#F5F0E6';
        ctx2d.font = 'bold 30px sans-serif';
        ctx2d.fillText('WAVE PENDULUM', 186, h * 0.46, 300);
        ctx2d.fillStyle = glowHex;
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText(`SERIES 09 · ${pendulumCount} HARMONICS`, 186, h * 0.75, 300);
    }, {
        width: 512, height: 160,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
        nightUseAccent: true
    });
    mountSurfaceDecal('executive_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.064 * S], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear Engineering Bay (back_34 polish)
    const rearBay = markNamedPart(makeMesh(
        'plinth_rear_bay',
        makeRecessedPanel(0.36 * S, 0.084 * S, 0.032 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
        matFrame
    ));
    rearBay.position.set(0, plinthBaseY + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.006 * S);
    const dialGeo = makeLatheProfile([
        [0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const rearDial = makeMesh('rear_tension_dial', dialGeo, matBob);
    rearDial.rotation.x = -Math.PI * 0.5;
    rearDial.position.set(0.08 * S, plinthBaseY + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.008 * S);
    const portRing = makeMesh('rear_power_port', dialGeo, matRubber);
    portRing.scale.set(0.65, 0.7, 0.65);
    portRing.rotation.x = -Math.PI * 0.5;
    portRing.position.set(-0.09 * S, plinthBaseY + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.008 * S);
    animGroup.add(rearBay, rearDial, portRing);
    dialGeo.dispose();

    // 2. Twin Sculpted A-Frame Gantries & Overhead Suspension Beam
    const stanchionCollarGeo = makeLatheProfile([
        [0, 0], [0.044 * S, 0], [0.044 * S, 0.018 * S], [0.030 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const crownBlockGeo = makeRoundedBox(0.072 * S, 0.082 * S, 0.165 * S, 0.016 * S, 2, 2.5);
    const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.018 * S, 6);

    for (const sx of [-1, 1]) {
        const side = sx > 0 ? 'l' : 'r';
        const ax = sx * L.archHalfW;

        const crown = markNamedPart(makeMesh(`gantry_crown_${side}`, crownBlockGeo, matFrame));
        crown.position.set(ax, L.beamCenterY, 0);
        animGroup.add(crown);

        const gusset = makeMesh(
            `gantry_gusset_${side}`,
            makeRoundedBox(0.036 * S, 0.032 * S, L.archFootSpreadZ * 1.48, 0.008 * S, 2, 2.4),
            matBob
        );
        gusset.position.set(ax, plinthTopY + 0.24 * S, 0);
        animGroup.add(gusset);

        for (const sz of [-1, 1]) {
            const zTag = sz > 0 ? 'f' : 'b';
            const fz = sz * L.archFootSpreadZ;
            const collar = makeMesh(`gantry_base_collar_${side}_${zTag}`, stanchionCollarGeo, matBob);
            collar.position.set(ax, plinthTopY - 0.008 * S, fz);
            animGroup.add(collar);

            makeStrutBetween(
                `gantry_strut_${side}_${zTag}`,
                [ax, plinthTopY + 0.015 * S, fz],
                [ax, L.beamCenterY - 0.010 * S, sz * 0.044 * S],
                [0.022 * S, 0.016 * S],
                matFrame,
                { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
            );

            const bolt = makeMesh(`gantry_crown_bolt_${side}_${zTag}`, boltGeo, matBob);
            bolt.rotation.z = Math.PI * 0.5;
            bolt.position.set(ax + sx * 0.036 * S, L.beamCenterY, sz * 0.046 * S);
            animGroup.add(bolt);
        }
    }
    stanchionCollarGeo.dispose();
    crownBlockGeo.dispose();
    boltGeo.dispose();

    const topBeam = markNamedPart(makeMesh(
        'gantry_top_beam',
        makeRoundedBox(L.archHalfW * 2 + 0.02 * S, L.beamH, L.beamD, 0.016 * S, 3, 2.55),
        matFrame
    ));
    topBeam.position.set(0, L.beamCenterY, 0);
    const indexRail = makeMesh(
        'gantry_index_rail',
        makeRoundedBox(L.arrayHalfW * 2 + 0.06 * S, 0.016 * S, 0.032 * S, 0.005 * S, 2, 2.4),
        matBob
    );
    indexRail.position.set(0, beamTopY + 0.005 * S, 0);
    animGroup.add(topBeam, indexRail);

    // Central Phase Finial Core (core_pivot with idleMotion)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, beamTopY + 0.056 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const coreRingGeo = new THREE.TorusGeometry(0.044 * S, 0.007 * S, 8, 20);
    const coreRing = makeMesh('core_gyro_ring', coreRingGeo, matBob);
    coreRing.rotation.set(0.32, 0, 0.22);
    const coreGem = makeMesh('core_phase_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false);
    const corePedestal = makeMesh('core_stem_mount', makeRoundedBox(0.024 * S, 0.030 * S, 0.024 * S, 0.006 * S, 2, 2.4), matBob);
    corePedestal.position.set(0, beamTopY + 0.018 * S, 0);
    animGroup.add(corePedestal);
    corePivot.add(coreRing, coreGem);
    coreRingGeo.dispose();

    // 3. Graduated Wave Pendulum Array (V-Wires + Sculpted Lathe Bobs)
    const bobGeo = makeLatheProfile([
        [0, -L.rBob * 1.18],
        [L.rBob * 0.16, -L.rBob * 1.02],
        [L.rBob * 0.62, -L.rBob * 0.78],
        [L.rBob * 0.96, -L.rBob * 0.30],
        [L.rBob, 0],
        [L.rBob * 0.96, L.rBob * 0.30],
        [L.rBob * 0.64, L.rBob * 0.76],
        [L.rBob * 0.28, L.rBob * 1.04],
        [L.rBob * 0.24, L.rBob * 1.24],
        [0, L.rBob * 1.28]
    ], 16);
    const bobBandGeo = new THREE.TorusGeometry(L.rBob * 1.01, 0.0045 * S, 6, 16);
    const clampGeo = makeRoundedBox(0.026 * S, 0.022 * S, L.beamD + 0.012 * S, 0.006 * S, 2, 2.4);
    const swingAmpRad = 0.36;

    for (let i = 0; i < L.pendulumCount; i++) {
        const u = L.pendulumCount > 1 ? i / (L.pendulumCount - 1) : 0.5;
        const px = -L.arrayHalfW + u * (L.arrayHalfW * 2);
        const dropLen = L.lenMin + u * (L.lenMax - L.lenMin);
        const swingAngleX = Math.sin(u * Math.PI * 2.15 + wavePhase * Math.PI * 2.0) * swingAmpRad;

        const clampMesh = makeMesh(`pendulum_clamp_${i + 1}`, clampGeo, matBob);
        clampMesh.position.set(px, L.beamCenterY, 0);
        animGroup.add(clampMesh);

        const pPivot = mountPivotAtLocal(`pendulum_${i + 1}_pivot`, animGroup, [px, L.beamPivotY, 0], {
            role: 'pendulum_swing',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [-38, 38] },
            idleMotion: { swayAmpDeg: 20, swayHz: 0.70 + u * 0.35 }
        });
        if (i === 0 || i === Math.floor(L.pendulumCount / 2) || i === L.pendulumCount - 1) {
            markNamedPart(pPivot);
        }

        const pOffset = makeOffsetGroup(pPivot, `pendulum_${i + 1}_offset`, { rot: [swingAngleX, 0, 0] });
        const bobY = -dropLen;

        makeStrutBetween(
            `pendulum_wire_${i + 1}_f`,
            [0, 0.008 * S, L.wireSpreadZ],
            [0, bobY + L.rBob * 1.08, 0],
            L.rWire,
            matWire,
            { embed: 0.008 * S, radialSeg: 6, parent: pOffset }
        );
        makeStrutBetween(
            `pendulum_wire_${i + 1}_b`,
            [0, 0.008 * S, -L.wireSpreadZ],
            [0, bobY + L.rBob * 1.08, 0],
            L.rWire,
            matWire,
            { embed: 0.008 * S, radialSeg: 6, parent: pOffset }
        );

        const bobMesh = makeMesh(`pendulum_bob_${i + 1}`, bobGeo, matBob);
        bobMesh.position.set(0, bobY, 0);
        const bandMesh = makeMesh(`pendulum_bob_band_${i + 1}`, bobBandGeo, matFrame);
        bandMesh.rotation.x = Math.PI * 0.5;
        bandMesh.position.set(0, bobY, 0);
        pOffset.add(bobMesh, bandMesh);
    }
    bobGeo.dispose();
    bobBandGeo.dispose();
    clampGeo.dispose();

    // 4. Optional Magnetic Launch / Starter Bar (Structure Toggle)
    if (hasStarterBar) {
        const barPivotY = plinthTopY + 0.24 * S;
        const starterPivot = markNamedPart(mountPivotAtLocal('starter_bar_pivot', animGroup, [0, barPivotY, 0.08 * S], {
            role: 'starter_paddle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-40, 30] }
        }));
        const starterOffset = makeOffsetGroup(starterPivot, 'starter_bar_offset', { rot: [0.22, 0, 0] });
        const barZ = 0.175 * S;
        const barHalfW = L.archHalfW - 0.022 * S;

        const paddleBar = makeMesh(
            'starter_paddle_bar',
            makeRoundedBox(barHalfW * 2, 0.024 * S, 0.032 * S, 0.008 * S, 2, 2.5),
            matPlinth
        );
        paddleBar.position.set(0, 0, barZ);
        starterOffset.add(paddleBar);

        const capGeo = makeRoundedBox(0.024 * S, 0.030 * S, 0.038 * S, 0.007 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            const side = sx > 0 ? 'l' : 'r';
            makeStrutBetween(
                `starter_arm_${side}`,
                [sx * barHalfW, 0, 0],
                [sx * barHalfW, 0, barZ],
                0.011 * S,
                matBob,
                { embed: 0.012 * S, radialSeg: 8, parent: starterOffset }
            );
            const cap = makeMesh(`starter_cap_${side}`, capGeo, matBob);
            cap.position.set(sx * (barHalfW - 0.004 * S), 0, barZ);
            starterOffset.add(cap);
        }
        capGeo.dispose();

        const gripHandle = makeMesh(
            'starter_thumb_grip',
            makeRoundedBox(0.11 * S, 0.018 * S, 0.036 * S, 0.006 * S, 2, 2.4),
            matBob
        );
        gripHandle.position.set(0, 0, barZ + 0.022 * S);
        starterOffset.add(gripHandle);
    }

    // 5. Socket & Analytical Physics Collider
    addSocket('label_anchor', animGroup, [0, beamTopY + 0.16 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_executive_wave_pendulum', type: 'box', parentNode: animGroup, layer: 'prop' });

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