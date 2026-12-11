// Asset: regolith_mining_scoop | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Lunar/planetary rotary bucket-drum regolith harvester with telescoping boom hydraulics,
// articulated debris shroud, hopper sieve, and rear transfer ports.

export const meta = {
    id: 'regolith_mining_scoop',
    name: 'Regolith Mining Scoop',
    pack: 'space_pack',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rotary_machinery', 'pipe_ports', 'excavator_scoop'],
    sceneTags: ['space', 'lunar', 'regolith', 'mining', 'scoop', 'excavator', 'machinery', 'industrial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'artemis_white', options: ['artemis_white', 'hazard_amber', 'lunar_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scoopCount: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        hasDustShield: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Artemis White Harvester', values: { colorway: 'artemis_white', accentColor: '', scoopCount: 8, hasDustShield: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 6-Scoop Core', values: { colorway: 'lunar_slate', accentColor: '', scoopCount: 6, hasDustShield: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy 10-Scoop Amber', values: { colorway: 'hazard_amber', accentColor: '', scoopCount: 10, hasDustShield: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Lunar Night Operation', values: { colorway: 'artemis_white', accentColor: '#00E5FF', scoopCount: 8, hasDustShield: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Open-Drum Heavy Rig', values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', scoopCount: 10, hasDustShield: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['lunar_regolith_silo', 'orbital_sample_rover', 'helium3_refinery_unit', 'lunar_habitat_airlock'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, makeStrutBetween,
        makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
        makeRecessedPanel, makeSmoothBlob, makeCurvedPatch, makeTaperedTube,
        buildTelescopingPiston,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['artemis_white', 'hazard_amber', 'lunar_slate'], 'artemis_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scoopCount = clampInt(options.scoopCount, 6, 10, 8);
    const hasDustShield = options.hasDustShield !== undefined ? Boolean(options.hasDustShield) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, scoopCount, hasDustShield, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16C_precision_machinery', rigClass: 'rotary_mechanism',
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        artemis_white: { armor: '#E4E8EE', frame: '#3A414A', drum: '#D4A24C', pad: '#252932', regolith: '#7A828E', solar: '#1E3A5F', glow: '#00E5FF' },
        hazard_amber: { armor: '#E09A2B', frame: '#2E343D', drum: '#B8C4D0', pad: '#22262E', regolith: '#727882', solar: '#1B3654', glow: '#FF9E2C' },
        lunar_slate: { armor: '#5A6472', frame: '#2D323A', drum: '#D4A24C', pad: '#1F232A', regolith: '#838B96', solar: '#224268', glow: '#3FB950' }
    };
    const pal = PALETTES[colorway] || PALETTES.artemis_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        smooth: roleProfile.smoothness || 2.45,
        padH: 0.08 * S,
        padW: 0.24 * S,
        padD: 0.28 * S,
        padX: 0.62 * S,
        padFrontZ: 0.30 * S,
        padRearZ: -0.54 * S,
        deckW: 1.02 * S,
        deckH: 0.16 * S,
        deckD: 1.06 * S,
        deckY: 0.20 * S,
        deckZ: -0.10 * S,
        bodyW: 0.90 * S,
        bodyH: 0.56 * S,
        bodyD: 0.82 * S,
        bodyY: 0.54 * S,
        bodyZ: -0.16 * S,
        hopperW: 0.74 * S,
        hopperH: 0.14 * S,
        hopperD: 0.64 * S,
        hopperY: 0.86 * S,
        boomPivotY: 0.52 * S,
        boomPivotZ: 0.28 * S,
        boomArmX: 0.36 * S,
        boomLen: 0.64 * S,
        boomPitchRad: 0.15,
        rDrum: 0.20 * S,
        drumLen: 0.60 * S,
        rGear: 0.16 * S,
        rGauge: 0.095 * S,
        portX: 0.25 * S,
        portY: 0.44 * S,
        portZ: -0.57 * S,
        scoopCount,
        hasDustShield
    });

    const matArmor = makeMat('mat_scoop_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.16, hdrMetalness: 0.30,
        microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matFrame = makeMat('mat_scoop_frame', 'secondary_trim', {
        color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80,
        microKind: 'metal', weathering: 'subtle'
    });
    const matDrum = makeMat('mat_scoop_drum', 'metal_hardware', {
        color: pal.drum, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90,
        aoAxis: 'radial_x', microKind: 'metal'
    });
    const matChrome = makeMat('mat_scoop_chrome', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
    });
    const matPad = makeMat('mat_scoop_pad', 'stone_mineral', {
        color: pal.pad, roughness: 0.88, metalness: 0.03, microKind: 'rubber'
    });
    const matRegolith = makeMat('mat_scoop_regolith', 'stone_mineral', {
        color: pal.regolith, roughness: 0.92, metalness: 0.02, microKind: 'stone'
    });
    const matSolar = makeMat('mat_scoop_solar', 'glass_clear', {
        color: pal.solar, roughness: 0.12, metalness: 0.38, hdrMetalness: 0.58, microKind: 'panel_lines'
    });
    const matGlow = makeMat('mat_scoop_beacon', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.artemis_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_scoop_armor) matByName.mat_scoop_armor.color.set(p.armor);
        if (matByName.mat_scoop_frame) matByName.mat_scoop_frame.color.set(p.frame);
        if (matByName.mat_scoop_drum) matByName.mat_scoop_drum.color.set(p.drum);
        if (matByName.mat_scoop_pad) matByName.mat_scoop_pad.color.set(p.pad);
        if (matByName.mat_scoop_regolith) matByName.mat_scoop_regolith.color.set(p.regolith);
        if (matByName.mat_scoop_beacon) {
            matByName.mat_scoop_beacon.color.set(g);
            setDayEmissive(matByName.mat_scoop_beacon, g, 0.30);
            setNightEmissive(matByName.mat_scoop_beacon, g, 1.55);
        }
    });

    // 1. Outrigger Stabilizer Pads & Base Chassis Deck
    const deck = markNamedPart(makeMesh(
        'scoop_base_deck',
        bakeConvexEdgeHighlight(makeRoundedBox(L.deckW, L.deckH, L.deckD, 0.032 * S, 2, L.smooth)),
        matFrame
    ));
    deck.position.set(0, L.deckY, L.deckZ);
    animGroup.add(deck);

    const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.022 * S, 2, 2.4);
    const padCapGeo = makeRoundedBox(L.padW * 0.72, 0.036 * S, L.padD * 0.72, 0.012 * S, 1, 2.5);
    const outriggers = [
        { tag: 'fl', sx: 1, sz: 1, z: L.padFrontZ, dz: L.deckZ + L.deckD * 0.36 },
        { tag: 'fr', sx: -1, sz: 1, z: L.padFrontZ, dz: L.deckZ + L.deckD * 0.36 },
        { tag: 'rl', sx: 1, sz: -1, z: L.padRearZ, dz: L.deckZ - L.deckD * 0.36 },
        { tag: 'rr', sx: -1, sz: -1, z: L.padRearZ, dz: L.deckZ - L.deckD * 0.36 }
    ];
    for (const o of outriggers) {
        const px = o.sx * L.padX;
        const pad = makeMesh(`scoop_foot_pad_${o.tag}`, padGeo, matPad);
        pad.position.set(px, L.padH * 0.5, o.z);
        const cap = makeMesh(`scoop_foot_cap_${o.tag}`, padCapGeo, matFrame);
        cap.position.set(px, L.padH + 0.012 * S, o.z);
        const strut = makeStrutBetween(
            `scoop_outrigger_strut_${o.tag}`,
            [o.sx * (L.deckW * 0.44), L.deckY, o.dz],
            [px, L.padH, o.z],
            [0.048 * S, 0.040 * S],
            matFrame,
            { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
        );
        animGroup.add(pad, cap, strut);
    }
    padGeo.dispose();
    padCapGeo.dispose();

    // 2. Armored Power Housing & Open-Top Regolith Hopper
    const body = markNamedPart(makeMesh(
        'scoop_main_housing',
        bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, 2, L.smooth)),
        matArmor
    ));
    body.position.set(0, L.bodyY, L.bodyZ);
    animGroup.add(body);

    const hopper = markNamedPart(makeMesh(
        'scoop_regolith_hopper',
        bakeConvexEdgeHighlight(makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, 0.065 * S, 0.095 * S, 0.016 * S, { upAxis: '+y' })),
        matFrame
    ));
    hopper.position.set(0, L.hopperY, L.bodyZ);
    animGroup.add(hopper);

    // Sculpted sifted regolith pile inside hopper for top-down richness
    const clumpPositions = [
        [0, L.hopperY + 0.015 * S, L.bodyZ, 0.24 * S, 0.48],
        [-0.16 * S, L.hopperY + 0.005 * S, L.bodyZ + 0.09 * S, 0.16 * S, 0.52],
        [0.15 * S, L.hopperY + 0.008 * S, L.bodyZ - 0.08 * S, 0.17 * S, 0.50],
        [0.04 * S, L.hopperY + 0.012 * S, L.bodyZ + 0.12 * S, 0.13 * S, 0.55]
    ];
    for (let i = 0; i < clumpPositions.length; i++) {
        const [cx, cy, cz, cr, sy] = clumpPositions[i];
        const blobGeo = makeSmoothBlob(cr, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 2.8, scaleX: 1.15, scaleY: sy, scaleZ: 1.05, seed: 41 + i * 17 });
        const clump = makeMesh(`scoop_regolith_mound_${i + 1}`, blobGeo, matRegolith);
        clump.position.set(cx, cy, cz);
        clump.rotation.y = (rand() - 0.5) * 0.5;
        animGroup.add(clump);
        blobGeo.dispose();
    }

    // Front hazard chevron & unit ID stencil decal on housing front face
    const matStencil = makeCanvasDecal('mat_scoop_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#20242C';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#E6A82E';
        const stripeW = 36;
        for (let x = -h; x < w + h; x += stripeW * 2) {
            ctx2d.beginPath();
            ctx2d.moveTo(x, h);
            ctx2d.lineTo(x + stripeW, h);
            ctx2d.lineTo(x + stripeW + h * 0.45, h * 0.62);
            ctx2d.lineTo(x + h * 0.45, h * 0.62);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = '#F2F5F9';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('RMS-09', w * 0.5, h * 0.32, w * 0.86);
    }, { width: 320, height: 160, transparent: false, roughness: 0.48 });
    mountSurfaceDecal('scoop_front_stencil', body, matStencil, [0.42 * S, 0.20 * S], {
        face: '+z', offsetUV: [0, 0.04 * S], surfaceOffset: 0.005 * S, parent: animGroup
    });

    // 3. Articulated Scoop Boom, Telescoping Hydraulic Pistons & Rotary Bucket-Drum
    const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.16 * S, 0.020 * S, 2, 2.5));
    const lampBodyGeo = makeRoundedBox(0.09 * S, 0.075 * S, 0.09 * S, 0.014 * S, 1, 2.5);
    const lampLensGeo = makeRoundedBox(0.068 * S, 0.052 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const trun = makeMesh(`scoop_trunnion_${tag}`, trunnionGeo, matFrame);
        trun.position.set(sgn * L.boomArmX, L.boomPivotY, L.boomPivotZ - 0.04 * S);
        const lamp = makeMesh(`scoop_worklamp_${tag}`, lampBodyGeo, matFrame);
        lamp.position.set(sgn * L.boomArmX, L.boomPivotY + 0.155 * S, L.boomPivotZ - 0.02 * S);
        const lens = makeMesh(`scoop_worklamp_lens_${tag}`, lampLensGeo, matGlow, false);
        lens.position.set(sgn * L.boomArmX, L.boomPivotY + 0.155 * S, L.boomPivotZ + 0.028 * S);
        animGroup.add(trun, lamp, lens);
    }
    trunnionGeo.dispose();
    lampBodyGeo.dispose();
    lampLensGeo.dispose();

    const boomPivot = markNamedPart(mountPivotAtLocal('boom_pivot', animGroup, [0, L.boomPivotY, L.boomPivotZ], {
        role: 'boom_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-30, 22] }
    }));
    const boomOffset = makeOffsetGroup(boomPivot, 'boom_offset', { rot: [L.boomPitchRad, 0, 0] });

    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.13 * S, L.boomLen + 0.08 * S, 0.022 * S, 2, L.smooth));
    const clevisGeo = makeRoundedBox(0.06 * S, 0.08 * S, 0.09 * S, 0.012 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = markNamedPart(makeMesh(`scoop_boom_arm_${tag}`, armGeo, matArmor));
        arm.position.set(sgn * L.boomArmX, 0, L.boomLen * 0.48);
        const clevis = makeMesh(`scoop_boom_clevis_${tag}`, clevisGeo, matFrame);
        clevis.position.set(sgn * L.boomArmX, 0.075 * S, L.boomLen * 0.46);
        boomOffset.add(arm, clevis);
    }
    armGeo.dispose();
    clevisGeo.dispose();

    const brace = makeMesh('scoop_boom_crossbrace', makeRoundedBox(L.boomArmX * 1.94, 0.085 * S, 0.11 * S, 0.018 * S, 1, 2.5), matFrame);
    brace.position.set(0, 0.01 * S, L.boomLen * 0.36);
    boomOffset.add(brace);

    // Coupled hydraulic pistons bridging main housing to articulated boomOffset
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        buildTelescopingPiston(
            `boom_piston_${tag}`,
            animGroup,
            [sgn * L.boomArmX, L.bodyY + 0.22 * S, L.bodyZ + L.bodyD * 0.46],
            boomOffset,
            [sgn * L.boomArmX, 0.08 * S, L.boomLen * 0.46],
            [0.036 * S, 0.020 * S],
            { cylinder: matFrame, rod: matChrome },
            { embed: 0.02 * S, maxStrokeRatio: 0.45 }
        );
    }

    // Rotary Scoop Drum Pivot (spins around X; aoAxis: 'radial_x' on matDrum)
    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', boomOffset, [0, 0, L.boomLen], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));

    const halfDrum = L.drumLen * 0.5;
    const drumProfile = [
        [0, -halfDrum - 0.07 * S],
        [0.065 * S, -halfDrum - 0.07 * S],
        [0.065 * S, -halfDrum],
        [L.rDrum * 0.92, -halfDrum],
        [L.rDrum, -halfDrum + 0.03 * S],
        [L.rDrum, halfDrum - 0.03 * S],
        [L.rDrum * 0.92, halfDrum],
        [0.065 * S, halfDrum],
        [0.065 * S, halfDrum + 0.07 * S],
        [0, halfDrum + 0.07 * S]
    ];
    const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile(drumProfile, 20));
    drumGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(markNamedPart(makeMesh('scoop_rotary_drum', drumGeo, matDrum)));
    drumGeo.dispose();

    const ringGeo = makeLatheProfile([
        [L.rDrum * 0.85, -0.025 * S], [L.rDrum * 1.07, -0.025 * S],
        [L.rDrum * 1.07, 0.025 * S], [L.rDrum * 0.85, 0.025 * S]
    ], 18);
    ringGeo.rotateZ(-Math.PI * 0.5);
    for (const sx of [-1, 1]) {
        const ring = makeMesh(`scoop_drum_rim_${sx > 0 ? 'l' : 'r'}`, ringGeo, matFrame);
        ring.position.set(sx * (halfDrum - 0.04 * S), 0, 0);
        rotorPivot.add(ring);
    }
    ringGeo.dispose();

    // Radial Scoop Buckets + Ripper Teeth centered symmetrically around rotorPivot [0,0,0]
    const bladeW = L.drumLen * 0.78;
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeW, 0.095 * S, 0.028 * S, 0.008 * S, 1, 2.5));
    const toothGeo = makeRoundedBox(0.032 * S, 0.045 * S, 0.024 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < L.scoopCount; i++) {
        const ang = (i / L.scoopCount) * Math.PI * 2;
        const rBlade = L.rDrum + 0.030 * S;
        const blade = makeMesh(`scoop_bucket_blade_${i + 1}`, bladeGeo, matDrum);
        blade.position.set(0, Math.sin(ang) * rBlade, Math.cos(ang) * rBlade);
        blade.rotation.x = -ang + 0.52;
        rotorPivot.add(blade);

        const rTooth = L.rDrum + 0.062 * S;
        const tAng = ang + 0.14;
        for (const tx of [-0.16 * S, 0, 0.16 * S]) {
            const tooth = makeMesh(`scoop_tooth_${i + 1}_${tx === 0 ? 'c' : tx > 0 ? 'l' : 'r'}`, toothGeo, matChrome);
            tooth.position.set(tx, Math.sin(tAng) * rTooth, Math.cos(tAng) * rTooth);
            tooth.rotation.x = -tAng + 0.45;
            rotorPivot.add(tooth);
        }
    }
    bladeGeo.dispose();
    toothGeo.dispose();

    // 4. Optional Dust Deflector Shroud & Top Solar Trickle-Charge Panel (Structure Knob)
    if (L.hasDustShield) {
        const shroudGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.drumLen * 1.06, 0.34 * S, 0.024 * S, 0.25, 2.8, { segX: 8, segY: 8 }));
        const shroud = markNamedPart(makeMesh('scoop_dust_shield', shroudGeo, matArmor));
        shroud.position.set(0, L.rDrum + 0.12 * S, L.boomLen - 0.10 * S);
        shroud.rotation.x = -0.68;
        boomOffset.add(shroud);
        shroudGeo.dispose();

        for (const sgn of [-1, 1]) {
            const sBrk = makeStrutBetween(
                `scoop_shield_strut_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * L.boomArmX, 0.04 * S, L.boomLen * 0.72],
                [sgn * (L.drumLen * 0.46), L.rDrum + 0.09 * S, L.boomLen - 0.12 * S],
                0.018 * S,
                matFrame,
                { embed: 0.016 * S, radialSeg: 6, parent: boomOffset }
            );
            boomOffset.add(sBrk);
        }

        const solarFrame = markNamedPart(makeMesh('scoop_solar_frame', makeRoundedBox(0.56 * S, 0.032 * S, 0.32 * S, 0.010 * S, 1, 2.5), matFrame));
        solarFrame.position.set(0, L.hopperY + 0.22 * S, L.bodyZ - 0.26 * S);
        solarFrame.rotation.x = -0.28;
        const solarCells = makeMesh('scoop_solar_cells', makeRoundedBox(0.50 * S, 0.016 * S, 0.26 * S, 0.005 * S, 1, 2.5), matSolar);
        solarCells.position.set(0, 0.016 * S, 0);
        solarFrame.add(solarCells);
        animGroup.add(solarFrame);

        for (const sgn of [-1, 1]) {
            const pStrut = makeStrutBetween(
                `scoop_solar_post_${sgn > 0 ? 'l' : 'r'}`,
                [sgn * 0.20 * S, L.hopperY + 0.04 * S, L.bodyZ - 0.28 * S],
                [sgn * 0.20 * S, L.hopperY + 0.21 * S, L.bodyZ - 0.26 * S],
                0.020 * S,
                matChrome,
                { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
            );
            animGroup.add(pStrut);
        }
    }

    // 5. Right-Side (-X) Exposed Rotary Sieve Gear & Braided Hydraulic Conduit
    const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-L.bodyW * 0.5 - 0.055 * S, L.bodyY, L.bodyZ], {
        role: 'vfx_spinner', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
    }));
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.46), 0.055 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }));
    gearPivot.add(markNamedPart(makeMesh('scoop_drive_gear', cogGeo, matDrum)));
    cogGeo.dispose();

    const gearHubGeo = makeLatheProfile([[0, -0.045 * S], [0.055 * S, -0.045 * S], [0.055 * S, 0.045 * S], [0, 0.045 * S]], 12);
    gearHubGeo.rotateZ(-Math.PI * 0.5);
    gearPivot.add(makeMesh('scoop_drive_gear_hub', gearHubGeo, matFrame));
    gearHubGeo.dispose();

    const conduitGeo = makeTaperedTube([
        [-L.bodyW * 0.48, L.bodyY + 0.16 * S, L.bodyZ + 0.22 * S],
        [-L.bodyW * 0.56, L.bodyY + 0.22 * S, L.bodyZ + 0.04 * S],
        [-L.bodyW * 0.55, L.bodyY + 0.18 * S, L.bodyZ - 0.22 * S],
        [-L.bodyW * 0.48, L.bodyY + 0.06 * S, L.bodyZ - 0.30 * S]
    ], 0.022 * S, 14, 8);
    animGroup.add(makeMesh('scoop_hydraulic_conduit', conduitGeo, matPad));
    conduitGeo.dispose();

    // 6. Left-Side (+X) Telemetry Pod, Circular Pressure Gauge & Comms Antenna (Hero Asymmetry)
    const telePod = markNamedPart(makeMesh(
        'scoop_telemetry_pod',
        bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.30 * S, 0.34 * S, 0.024 * S, 2, L.smooth)),
        matFrame
    ));
    telePod.position.set(L.bodyW * 0.5 + 0.05 * S, L.bodyY + 0.02 * S, L.bodyZ + 0.04 * S);
    animGroup.add(telePod);

    const bezelGeo = makeLatheProfile([
        [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [L.rGauge * 0.86, 0.044 * S], [0, 0.044 * S]
    ], 18);
    bezelGeo.rotateZ(-Math.PI * 0.5);
    const gaugeBezel = makeMesh('scoop_pressure_gauge_bezel', bezelGeo, matChrome);
    gaugeBezel.position.set(L.bodyW * 0.5 + 0.115 * S, L.bodyY + 0.03 * S, L.bodyZ + 0.04 * S);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const matGauge = makeCanvasDecal('mat_scoop_gauge', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#141922';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#DCE4EC';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.strokeStyle = '#FF9E2C';
        ctx2d.lineWidth = 14;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.78, Math.PI * 1.95);
        ctx2d.stroke();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.5);
        ctx2d.lineTo(w * 0.74, h * 0.28);
        ctx2d.stroke();
        ctx2d.fillStyle = '#E4E8EE';
        ctx2d.font = 'bold 28px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('kPa', w * 0.5, h * 0.78, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25 });
    mountSurfaceDecal('scoop_pressure_gauge', gaugeBezel, matGauge, [L.rGauge * 1.62, L.rGauge * 1.62], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const antBase = makeMesh('scoop_antenna_base', makeLatheProfile([[0, 0], [0.055 * S, 0], [0.045 * S, 0.05 * S], [0, 0.05 * S]], 10), matFrame);
    antBase.position.set(L.bodyW * 0.38, L.bodyY + L.bodyH * 0.5 - 0.01 * S, L.bodyZ - L.bodyD * 0.36);
    const antMast = makeStrutBetween(
        'scoop_antenna_mast',
        [L.bodyW * 0.38, L.bodyY + L.bodyH * 0.5 + 0.03 * S, L.bodyZ - L.bodyD * 0.36],
        [L.bodyW * 0.42, L.bodyY + L.bodyH * 0.5 + 0.38 * S, L.bodyZ - L.bodyD * 0.40],
        [0.014 * S, 0.008 * S],
        matChrome,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    const antTip = makeMesh('scoop_antenna_tip', new THREE.SphereGeometry(0.022 * S, 8, 8), matGlow, false);
    antTip.position.set(L.bodyW * 0.42, L.bodyY + L.bodyH * 0.5 + 0.39 * S, L.bodyZ - L.bodyD * 0.40);
    animGroup.add(antBase, antMast, antTip);

    // Top-right-rear warning status beacon
    const beaconBase = makeMesh('scoop_beacon_base', makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.045 * S], [0, 0.045 * S]], 10), matFrame);
    beaconBase.position.set(-L.bodyW * 0.38, L.bodyY + L.bodyH * 0.5 - 0.01 * S, L.bodyZ - L.bodyD * 0.36);
    const beaconDome = makeMesh('scoop_status_beacon', new THREE.SphereGeometry(0.056 * S, 10, 8), matGlow, false);
    beaconDome.position.set(-L.bodyW * 0.38, L.bodyY + L.bodyH * 0.5 + 0.055 * S, L.bodyZ - L.bodyD * 0.36);
    animGroup.add(beaconBase, beaconDome);

    // 7. Back-3/4 Polish: Radiator Cooling Fins & Twin Regolith Transfer Pipe Ports
    const finGeo = makeRoundedBox(0.62 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.6);
    for (let f = 0; f < 4; f++) {
        const fin = makeMesh(`scoop_radiator_fin_${f + 1}`, finGeo, matFrame);
        fin.position.set(0, L.bodyY + 0.02 * S + f * 0.065 * S, L.portZ - 0.015 * S);
        animGroup.add(fin);
    }
    finGeo.dispose();

    const flangeGeo = makeLatheProfile([
        [0.062 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
        [0.088 * S, 0.032 * S], [0.088 * S, 0.14 * S], [0.062 * S, 0.14 * S]
    ], 14);
    flangeGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const port = makeMesh(`scoop_transfer_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
        port.position.set(sgn * L.portX, L.portY, L.portZ);
        animGroup.add(port);
    }
    flangeGeo.dispose();

    // 8. Standard Sockets & Analytical Colliders
    addSocket('claw_tip', boomOffset, [0, 0, L.boomLen + L.rDrum + 0.06 * S], [0, 0, 0], { accepts: ['vfx_impact', 'prop_small'] });
    addSocket('port_a', animGroup, [-L.portX, L.portY, L.portZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });
    addSocket('port_b', animGroup, [L.portX, L.portY, L.portZ - 0.14 * S], [0, Math.PI, 0], { accepts: ['pipe_port'] });

    addAutoCollider([deck, body, hopper], { name: 'col_scoop_chassis', type: 'box', parentNode: animGroup, layer: 'mechanism' });
    addAutoCollider(boomOffset, { name: 'col_scoop_boom', type: 'box', parentNode: boomOffset, layer: 'mechanism' });
    addAutoCollider(rotorPivot, { name: 'col_scoop_drum', type: 'capsule', axis: 'x', parentNode: rotorPivot, layer: 'mechanism' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {}
    });
}