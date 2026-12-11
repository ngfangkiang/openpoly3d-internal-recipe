// Asset: strider_tripod_synth | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Towering bio-mechanical tripod synth walker with articulated 3-leg kinematics,
// telescoping knee actuators, dorsal reactor core, and 360-degree underbelly warp turret.

export const meta = {
    id: 'strider_tripod_synth',
    name: 'Strider Tripod Synth',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'articulated_walker', 'bio_synth'],
    sceneTags: ['mech', 'tripod', 'strider', 'synth', 'walker', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'combine_slate', options: ['combine_slate', 'obsidian_void', 'ivory_synth'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 },
        hasWarpCannon: { type: 'boolean', group: 'structure', default: true },
        hasDorsalFinPack: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Combine Strider', values: { colorway: 'combine_slate', accentColor: '', legSpread: 1.0, hasWarpCannon: true, hasDorsalFinPack: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Tripod', values: { colorway: 'combine_slate', accentColor: '', legSpread: 0.85, hasWarpCannon: false, hasDorsalFinPack: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Overlord', values: { colorway: 'obsidian_void', accentColor: '', legSpread: 1.2, hasWarpCannon: true, hasDorsalFinPack: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Sentinel', values: { colorway: 'ivory_synth', accentColor: '#00E5FF', legSpread: 1.05, hasWarpCannon: true, hasDorsalFinPack: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Wide Recon Synth', values: { colorway: 'ivory_synth', accentColor: '#FF9E2C', legSpread: 1.15, hasWarpCannon: false, hasDorsalFinPack: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['synth_gunship_dropper', 'pulse_turret_emplacement', 'scifi_energy_cell', 'citadel_relay_pylon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        buildMechanicalLeg, buildTelescopingPiston,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeLoftSurface,
        makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['combine_slate', 'obsidian_void', 'ivory_synth'], 'combine_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.25, 1.0);
    const hasWarpCannon = options.hasWarpCannon !== undefined ? Boolean(options.hasWarpCannon) : true;
    const hasDorsalFinPack = options.hasDorsalFinPack !== undefined ? Boolean(options.hasDorsalFinPack) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, hasWarpCannon, hasDorsalFinPack, nightMode, scale: S });

    inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        combine_slate: { carapace: '#4D5C6B', trim: '#7A6855', frame: '#293038', chrome: '#B8C4D0', glow: '#00E5FF' },
        obsidian_void: { carapace: '#2D323C', trim: '#5B4548', frame: '#1D2026', chrome: '#D4A24C', glow: '#FF3B6B' },
        ivory_synth: { carapace: '#D8DEE6', trim: '#6B7480', frame: '#323942', chrome: '#C4D0DC', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.combine_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        hipY: 1.92 * S,
        hullW: 1.18 * S,
        hullH: 0.72 * S,
        hullD: 1.56 * S,
        rCoxa: 0.56 * S,
        rKnee: 1.16 * S * legSpread,
        rFoot: 1.48 * S * legSpread,
        kneeLiftY: 0.64 * S,
        footPadH: 0.12 * S,
        turretY: -0.36 * S,
        barrelLen: 0.64 * S,
        rCore: 0.16 * S,
        hasWarpCannon,
        hasDorsalFinPack
    });

    const matCarapace = makeMat('mat_synth_carapace', 'primary_surface', {
        color: pal.carapace, roughness: 0.26, metalness: 0.24, microKind: 'panel_lines'
    });
    const matTrim = makeMat('mat_synth_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.58, metalness: 0.12, microKind: 'hide_wrinkle'
    });
    const matFrame = makeMat('mat_synth_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_synth_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matGlow = makeMat('mat_synth_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalMat = makeCanvasDecal('mat_synth_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(235, 244, 255, 0.88)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(w * 0.16, h * 0.26);
        ctx.lineTo(w * 0.5, h * 0.12);
        ctx.lineTo(w * 0.84, h * 0.26);
        ctx.lineTo(w * 0.72, h * 0.76);
        ctx.lineTo(w * 0.28, h * 0.76);
        ctx.closePath();
        ctx.stroke();

        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.38, w * 0.09, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(235, 244, 255, 0.92)';
        ctx.font = 'bold 54px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('STR-09', w * 0.5, h * 0.62, w * 0.52);

        ctx.font = 'bold 28px monospace';
        ctx.fillText('SYNTH UNIT', w * 0.5, h * 0.86, w * 0.64);
    }, {
        size: 512, roughness: 0.34, metalness: 0.1,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.combine_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_synth_carapace) matByName.mat_synth_carapace.color.set(p.carapace);
        if (matByName.mat_synth_trim) matByName.mat_synth_trim.color.set(p.trim);
        if (matByName.mat_synth_frame) matByName.mat_synth_frame.color.set(p.frame);
        if (matByName.mat_synth_chrome) matByName.mat_synth_chrome.color.set(p.chrome);
        if (matByName.mat_synth_glow) {
            matByName.mat_synth_glow.color.set(g);
            setDayEmissive(matByName.mat_synth_glow, g, 0.42);
            setNightEmissive(matByName.mat_synth_glow, g, 1.55);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-14, 14], y: [-18, 18], z: [-14, 14] }
    }));

    // Primary sculpted bio-mechanical cephalothorax hull
    const hullPath = [
        [0, -0.02 * S, -L.hullD * 0.52],
        [0, 0.06 * S, -L.hullD * 0.16],
        [0, 0.08 * S, L.hullD * 0.18],
        [0, -0.02 * S, L.hullD * 0.50]
    ];
    const hullStations = [
        { t: 0.0, profile: 'circle', scaleX: L.hullW * 0.20, scaleY: L.hullH * 0.22 },
        { t: 0.25, profile: 'circle', scaleX: L.hullW * 0.48, scaleY: L.hullH * 0.48 },
        { t: 0.60, profile: 'circle', scaleX: L.hullW * 0.52, scaleY: L.hullH * 0.52 },
        { t: 0.86, profile: 'circle', scaleX: L.hullW * 0.40, scaleY: L.hullH * 0.38 },
        { t: 1.0, profile: 'circle', scaleX: L.hullW * 0.16, scaleY: L.hullH * 0.16 }
    ];
    const hullCoreGeo = makeLoftSurface(hullPath, hullStations, {
        tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(16, 10),
        normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const hullCore = markNamedPart(makeMesh('synth_carapace_core', hullCoreGeo, matTrim));
    chassisPivot.add(hullCore);

    // Layered overlapping dorsal chitin armor plates
    const plateFront = markNamedPart(makeMesh(
        'carapace_plate_front',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.82, 0.16 * S, L.hullD * 0.42, 0.045 * S, 2, 2.45, 0.88)),
        matCarapace
    ));
    plateFront.position.set(0, 0.26 * S, 0.30 * S);
    plateFront.rotation.x = 0.20;
    chassisPivot.add(plateFront);

    const plateMid = markNamedPart(makeMesh(
        'carapace_plate_mid',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.94, 0.18 * S, L.hullD * 0.44, 0.05 * S, 2, 2.45, 0.92)),
        matCarapace
    ));
    plateMid.position.set(0, 0.34 * S, -0.04 * S);
    plateMid.rotation.x = -0.05;
    chassisPivot.add(plateMid);

    const plateRear = makeMesh(
        'carapace_plate_rear',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.74, 0.16 * S, L.hullD * 0.40, 0.045 * S, 2, 2.45, 0.84)),
        matCarapace
    );
    plateRear.position.set(0, 0.24 * S, -0.42 * S);
    plateRear.rotation.x = -0.26;
    chassisPivot.add(plateRear);

    mountSurfaceDecal('dorsal_decal_insignia', plateFront, decalMat, [0.34 * S, 0.34 * S], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.02 * S]
    });

    // Underbelly dark frame rib-cage
    const bellyFrame = makeMesh(
        'underbelly_rib_cage',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.68, 0.22 * S, L.hullD * 0.64, 0.04 * S, 2, 2.55)),
        matFrame
    );
    bellyFrame.position.set(0, -0.18 * S, 0.02 * S);
    chassisPivot.add(bellyFrame);

    // Front optic brow visor & armored mandible cheek guards (+Z)
    const browBezel = makeMesh(
        'brow_visor_bezel',
        makeRecessedPanel(0.46 * S, 0.18 * S, 0.14 * S, 0.03 * S, 0.05 * S, 0.012 * S),
        matFrame
    );
    browBezel.position.set(0, 0.04 * S, L.hullD * 0.46);
    chassisPivot.add(browBezel);

    const browOptic = markNamedPart(makeMesh(
        'brow_optic_lens',
        makeRoundedBox(0.34 * S, 0.08 * S, 0.06 * S, 0.02 * S, 2, 2.4),
        matGlow,
        false
    ));
    browOptic.position.set(0, 0.04 * S, L.hullD * 0.50);
    chassisPivot.add(browOptic);

    const mandiblePts = [
        [0, 0], [0.22 * S, 0.06 * S], [0.26 * S, -0.06 * S], [0.10 * S, -0.20 * S], [-0.04 * S, -0.12 * S]
    ];
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const mandible = makeMesh(
            `mandible_guard_${tag}`,
            bakeConvexEdgeHighlight(makeBeveledExtrude(mandiblePts, 0.08 * S, 0.015 * S, { axis: 'x' })),
            matCarapace
        );
        mandible.position.set(sgn * 0.34 * S, -0.06 * S, L.hullD * 0.34);
        mandible.rotation.y = sgn * -0.22;
        chassisPivot.add(mandible);

        const cheekVent = makeMesh(
            `cheek_vent_${tag}`,
            makeRecessedPanel(0.10 * S, 0.18 * S, 0.34 * S, 0.02 * S, 0.04 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }),
            matFrame
        );
        cheekVent.position.set(sgn * (L.hullW * 0.46), 0.04 * S, 0.14 * S);
        chassisPivot.add(cheekVent);
    }

    // Back-3/4 rear exhaust cowling, twin vents & ventral tail keel (-Z)
    const rearExhaust = makeMesh(
        'rear_exhaust_shroud',
        makeRecessedPanel(0.46 * S, 0.22 * S, 0.14 * S, 0.03 * S, 0.05 * S, 0.01 * S, { upAxis: '-z' }),
        matFrame
    );
    rearExhaust.position.set(0, 0.02 * S, -L.hullD * 0.48);
    chassisPivot.add(rearExhaust);

    for (const sgn of [-1, 1]) {
        const ventGeo = makeLatheProfile([
            [0, 0], [0.08 * S, 0], [0.095 * S, 0.14 * S], [0.07 * S, 0.18 * S], [0, 0.18 * S]
        ], lodSeg(12, 8));
        ventGeo.rotateX(-Math.PI * 0.5);
        const vent = makeMesh(`rear_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matChrome);
        vent.position.set(sgn * 0.24 * S, 0.14 * S, -L.hullD * 0.42);
        chassisPivot.add(vent);
        ventGeo.dispose();
    }

    const tailKeelPts = [
        [0, 0], [-0.30 * S, 0.08 * S], [-0.36 * S, -0.06 * S], [-0.08 * S, -0.18 * S]
    ];
    const tailKeel = makeMesh(
        'tail_keel_fin',
        bakeConvexEdgeHighlight(makeBeveledExtrude(tailKeelPts, 0.10 * S, 0.016 * S, { axis: 'x' })),
        matCarapace
    );
    tailKeel.position.set(0, -0.08 * S, -L.hullD * 0.46);
    chassisPivot.add(tailKeel);

    // Hero Asymmetry: right-flank recon optic pod + left-flank telemetry mast
    const asymPod = makeMesh(
        'asym_sensor_pod_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 0.30 * S, 0.035 * S, 2, 2.5)),
        matCarapace
    );
    asymPod.position.set(-0.46 * S, 0.28 * S, 0.12 * S);
    chassisPivot.add(asymPod);

    const asymLens = makeMesh(
        'asym_sensor_lens_r',
        makeRoundedBox(0.11 * S, 0.09 * S, 0.05 * S, 0.02 * S, 2, 2.4),
        matGlow,
        false
    );
    asymLens.position.set(-0.46 * S, 0.28 * S, 0.26 * S);
    chassisPivot.add(asymLens);

    const asymMast = makeMesh(
        'asym_comms_mast_l',
        makeRoundedBox(0.036 * S, 0.54 * S, 0.036 * S, 0.01 * S, 1, 2.5),
        matFrame
    );
    asymMast.position.set(0.42 * S, 0.46 * S, -0.26 * S);
    asymMast.rotation.z = -0.12;
    chassisPivot.add(asymMast);

    const asymTip = makeMesh(
        'asym_comms_tip_l',
        makeRoundedBox(0.055 * S, 0.08 * S, 0.055 * S, 0.015 * S, 1, 2.4),
        matGlow,
        false
    );
    asymTip.position.set(0.45 * S, 0.72 * S, -0.26 * S);
    chassisPivot.add(asymTip);

    // Dorsal Energy Core (standard core_pivot contract)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, 0.44 * S, -0.14 * S], {
        role: 'energy_core', order: 'YXZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 1.2 }
    }));
    const coreCageGeo = makeLatheProfile([
        [0, -0.06 * S], [L.rCore * 1.12, -0.06 * S], [L.rCore * 1.24, 0.02 * S],
        [L.rCore * 0.92, 0.08 * S], [0, 0.08 * S]
    ], lodSeg(14, 8));
    corePivot.add(makeMesh('core_reactor_cage', coreCageGeo, matFrame));
    coreCageGeo.dispose();

    const coreCrystalGeo = makeLatheProfile([
        [0, 0.02 * S], [L.rCore * 0.72, 0.06 * S], [L.rCore * 0.62, 0.16 * S], [0, 0.22 * S]
    ], lodSeg(10, 6));
    corePivot.add(makeMesh('core_reactor_crystal', coreCrystalGeo, matGlow, false));
    coreCrystalGeo.dispose();

    // Optional Dorsal Fin Pack (structure knob)
    if (L.hasDorsalFinPack) {
        const crestPts = [
            [0, 0], [0.24 * S, 0.02 * S], [0.06 * S, 0.24 * S], [-0.20 * S, 0.16 * S], [-0.26 * S, 0]
        ];
        for (let i = 0; i < 3; i++) {
            const scaleFin = 1.0 - i * 0.16;
            const fin = makeMesh(
                `dorsal_spine_crest_${i + 1}`,
                bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.065 * S, 0.012 * S, { axis: 'x' })),
                matCarapace
            );
            fin.scale.set(1, scaleFin, scaleFin);
            fin.position.set(0, 0.40 * S - i * 0.05 * S, 0.26 * S - i * 0.34 * S);
            chassisPivot.add(fin);
        }
        const wingFinPts = [
            [0, 0], [0.34 * S, 0.18 * S], [0.26 * S, 0.32 * S], [-0.14 * S, 0.12 * S]
        ];
        for (const sgn of [-1, 1]) {
            const relayFin = makeMesh(
                `dorsal_relay_fin_${sgn > 0 ? 'l' : 'r'}`,
                bakeConvexEdgeHighlight(makeBeveledExtrude(wingFinPts, 0.055 * S, 0.01 * S, { axis: 'z' })),
                matCarapace
            );
            relayFin.position.set(sgn * 0.26 * S, 0.32 * S, -0.34 * S);
            relayFin.rotation.y = sgn > 0 ? 0.35 : Math.PI - 0.35;
            chassisPivot.add(relayFin);
        }
    }

    // Articulated 3-Leg Tripod Kinematics (120-degree radial layout)
    let sampleLegLen = 2.2 * S;
    const tripodLegs = [
        ['l1', 58],
        ['r1', -58],
        ['rear1', 180]
    ];
    for (const [tag, degA] of tripodLegs) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const leg = buildMechanicalLeg(`leg_${tag}`, chassisPivot, {
            coxaPos: [sx * L.rCoxa, 0.02 * S, cz * L.rCoxa],
            kneePos: [sx * L.rKnee, L.kneeLiftY, cz * L.rKnee],
            footPos: [sx * L.rFoot, -L.hipY + L.footPadH * 0.5, cz * L.rFoot]
        });
        sampleLegLen = leg.legLength;

        const coxaHousing = makeMesh(
            `coxa_socket_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.24 * S, 0.26 * S, 0.045 * S, 2, 2.5)),
            matFrame
        );
        const coxaCollar = makeMesh(
            `coxa_collar_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.14 * S, 0.28 * S, 0.035 * S, 2, 2.45)),
            matCarapace
        );
        coxaCollar.position.set(0, 0.08 * S, 0.02 * S);
        leg.coxaPivot.add(coxaHousing, coxaCollar);

        makeStrutBetween(`femur_strut_${tag}`, [0, 0, 0], leg.femurEndLocal, [0.085 * S, 0.072 * S], matFrame, { parent: leg.femurHost });
        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(
            `femur_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.16 * S, leg.femurLength * 0.78, 0.038 * S, 2, 2.45, 0.86)),
            matCarapace
        );
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.52 + 0.05 * S, leg.femurEndLocal[2] * 0.52);
        femurArmor.rotation.x = femurPitch;

        const femurTendon = makeMesh(
            `femur_tendon_${tag}`,
            makeRoundedBox(0.11 * S, 0.10 * S, leg.femurLength * 0.62, 0.025 * S, 2, 2.5),
            matTrim
        );
        femurTendon.position.set(0, leg.femurEndLocal[1] * 0.48 - 0.04 * S, leg.femurEndLocal[2] * 0.48);
        femurTendon.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor, femurTendon);

        const kneeDrumGeo = makeLatheProfile([
            [0, -0.11 * S], [0.12 * S, -0.11 * S], [0.13 * S, 0], [0.12 * S, 0.11 * S], [0, 0.11 * S]
        ], lodSeg(12, 8));
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_joint_drum_${tag}`, kneeDrumGeo, matFrame);
        kneeDrumGeo.dispose();

        const kneeCrest = makeMesh(
            `knee_crest_armor_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.28 * S, 0.24 * S, 0.04 * S, 2, 2.45, 0.72)),
            matCarapace
        );
        kneeCrest.position.set(0, 0.12 * S, 0.05 * S);
        kneeCrest.rotation.x = 0.24;

        makeStrutBetween(`tibia_strut_${tag}`, [0, 0, 0], leg.footEndLocal, [0.078 * S, 0.048 * S], matFrame, { parent: leg.kneePivot });
        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaGreave = makeMesh(
            `tibia_greave_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, leg.tibiaLength * 0.52, 0.15 * S, 0.03 * S, 2, 2.45, 0.78)),
            matCarapace
        );
        tibiaGreave.position.set(
            leg.footEndLocal[0] * 0.40,
            leg.footEndLocal[1] * 0.40,
            leg.footEndLocal[2] * 0.40 + 0.045 * S
        );
        tibiaGreave.rotation.x = -tibiaTilt;

        const ankleCollar = makeMesh(
            `ankle_collar_${tag}`,
            makeRoundedBox(0.14 * S, 0.24 * S, 0.15 * S, 0.028 * S, 2, 2.5),
            matTrim
        );
        ankleCollar.position.set(
            leg.footEndLocal[0] * 0.84,
            leg.footEndLocal[1] * 0.84,
            leg.footEndLocal[2] * 0.84
        );
        ankleCollar.rotation.x = -tibiaTilt;

        const footPad = makeMesh(
            `foot_pad_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.footPadH, 0.28 * S, 0.028 * S, 2, 2.5)),
            matFrame
        );
        footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);

        const footToeFront = makeMesh(
            `foot_toe_front_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footPadH * 0.72, 0.18 * S, 0.02 * S, 2, 2.45)),
            matCarapace
        );
        footToeFront.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - L.footPadH * 0.14, leg.footEndLocal[2] + 0.16 * S);

        const footSpurRear = makeMesh(
            `foot_spur_rear_${tag}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footPadH * 0.72, 0.14 * S, 0.02 * S, 2, 2.45)),
            matCarapace
        );
        footSpurRear.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - L.footPadH * 0.14, leg.footEndLocal[2] - 0.14 * S);

        leg.kneePivot.add(kneeDrum, kneeCrest, tibiaGreave, ankleCollar, footPad, footToeFront, footSpurRear);

        buildTelescopingPiston(
            `knee_piston_${tag}`,
            leg.femurHost, [0, leg.femurEndLocal[1] * 0.50 - 0.10 * S, leg.femurEndLocal[2] * 0.50],
            leg.kneePivot, [0, leg.footEndLocal[1] * 0.26, leg.footEndLocal[2] * 0.26 - 0.05 * S],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        addAutoCollider(leg.kneePivot, { name: `col_leg_${tag}`, type: 'capsule', parentNode: leg.kneePivot, layer: 'vehicle' });
    }

    // 360-Degree Underbelly Slew Turret (centered at X=0, Z=0 for clear tripod sweep)
    const slewCollarGeo = makeLatheProfile([
        [0, 0], [0.28 * S, 0], [0.30 * S, 0.08 * S], [0.24 * S, 0.14 * S], [0, 0.14 * S]
    ], lodSeg(16, 10));
    const slewCollar = makeMesh('turret_slew_collar', slewCollarGeo, matFrame);
    slewCollar.position.set(0, -0.34 * S, 0);
    chassisPivot.add(slewCollar);
    slewCollarGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.turretY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const turretYoke = makeMesh(
        'turret_yoke_body',
        bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.18 * S, 0.42 * S, 0.035 * S, 2, 2.5)),
        matFrame
    );
    turretYoke.position.set(0, -0.06 * S, 0);
    turretYaw.add(turretYoke);

    for (const sgn of [-1, 1]) {
        const cheek = makeMesh(
            `turret_cheek_${sgn > 0 ? 'l' : 'r'}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.24 * S, 0.34 * S, 0.02 * S, 2, 2.5)),
            matCarapace
        );
        cheek.position.set(sgn * 0.20 * S, -0.14 * S, 0.04 * S);
        turretYaw.add(cheek);
    }

    const turretEye = makeMesh(
        'turret_optic_eye',
        makeRoundedBox(0.14 * S, 0.06 * S, 0.05 * S, 0.015 * S, 1, 2.4),
        matGlow,
        false
    );
    turretEye.position.set(0, -0.06 * S, 0.21 * S);
    turretYaw.add(turretEye);

    const barrelPitch = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYaw, [0, -0.18 * S, 0.14 * S], {
        role: 'barrel_pitch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-20, 28] }
    }));
    const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitch, [0, 0, 0], {
        role: 'barrel_recoil', kind: 'prismatic_slide', axes: ['z'], limitsMeters: { z: [-0.16 * S, 0] }
    }));

    const receiver = makeMesh(
        'cannon_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.16 * S, 0.38 * S, 0.03 * S, 2, 2.5)),
        matCarapace
    );
    receiver.position.set(0, 0, 0.08 * S);
    recoilPivot.add(receiver);

    // Twin pulse repeater barrels
    const pulseGeo = makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.030 * S, L.barrelLen * 0.86], [0.040 * S, L.barrelLen * 0.96], [0, L.barrelLen * 0.96]
    ], lodSeg(10, 6));
    pulseGeo.rotateX(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pBarrel = makeMesh(`pulse_barrel_${tag}`, pulseGeo, matFrame);
        pBarrel.position.set(sgn * 0.075 * S, 0.03 * S, 0.18 * S);
        recoilPivot.add(pBarrel);

        const pMuzzle = makeMesh(
            `pulse_muzzle_${tag}`,
            makeRoundedBox(0.055 * S, 0.055 * S, 0.07 * S, 0.012 * S, 1, 2.5),
            matChrome
        );
        pMuzzle.position.set(sgn * 0.075 * S, 0.03 * S, 0.18 * S + L.barrelLen * 0.88);
        recoilPivot.add(pMuzzle);
    }
    pulseGeo.dispose();

    // Optional heavy underbelly warp cannon (structure knob)
    let muzzleZ = 0.18 * S + L.barrelLen * 0.96;
    if (L.hasWarpCannon) {
        muzzleZ = 0.18 * S + L.barrelLen * 1.12;
        const warpShroud = makeMesh(
            'warp_cannon_shroud',
            bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, L.barrelLen * 0.82, 0.03 * S, 2, 2.45)),
            matCarapace
        );
        warpShroud.position.set(0, -0.09 * S, 0.16 * S + L.barrelLen * 0.40);
        recoilPivot.add(warpShroud);

        for (const [label, yOff] of [['upper', -0.03 * S], ['lower', -0.15 * S]]) {
            const coil = makeMesh(
                `warp_coil_${label}`,
                makeRoundedBox(0.10 * S, 0.036 * S, L.barrelLen * 0.92, 0.01 * S, 1, 2.5),
                matChrome
            );
            coil.position.set(0, yOff, 0.18 * S + L.barrelLen * 0.52);
            recoilPivot.add(coil);
        }

        const warpConduit = makeMesh(
            'warp_core_conduit',
            makeRoundedBox(0.06 * S, 0.055 * S, L.barrelLen * 0.88, 0.015 * S, 1, 2.4),
            matGlow,
            false
        );
        warpConduit.position.set(0, -0.09 * S, 0.18 * S + L.barrelLen * 0.54);
        recoilPivot.add(warpConduit);

        const warpCrownGeo = makeLatheProfile([
            [0, 0], [0.068 * S, 0], [0.088 * S, 0.10 * S], [0.056 * S, 0.12 * S], [0, 0.12 * S]
        ], lodSeg(12, 8));
        warpCrownGeo.rotateX(Math.PI * 0.5);
        const warpCrown = makeMesh('warp_muzzle_crown', warpCrownGeo, matFrame);
        warpCrown.position.set(0, -0.09 * S, 0.18 * S + L.barrelLen * 0.96);
        recoilPivot.add(warpCrown);
        warpCrownGeo.dispose();
    }

    addSocket('turret_muzzle', recoilPivot, [0, L.hasWarpCannon ? -0.09 * S : 0.03 * S, muzzleZ], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('vfx_core', corePivot, [0, 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });

    addAutoCollider(chassisPivot, { name: 'col_synth_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addAutoCollider(turretYaw, { name: 'col_synth_turret', type: 'box', parentNode: turretYaw, layer: 'vehicle' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(sampleLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            stridePhaseCount: 3
        }
    });
}