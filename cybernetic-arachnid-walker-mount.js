// Asset: cybernetic_arachnid_walker_mount | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16B_combat_walker_mech) | Rig: rotary_mechanism (6-leg hexapod + elevated turret)
// Forward rider saddle + HUD yoke, 6 articulated hydraulic legs, rear reactor abdomen, self-shot-safe pulse turret.

export const meta = {
    id: 'cybernetic_arachnid_walker_mount',
    name: 'Cybernetic Arachnid Walker-Mount',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'rotating_turret', 'articulated_walker', 'rideable_mount'],
    sceneTags: ['mech', 'arachnid', 'spider', 'walker', 'mount', 'cybernetic', 'scifi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_cyber', options: ['obsidian_cyber', 'arctic_recon', 'crimson_widow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        legSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Cyber-Arachnid',
            values: { colorway: 'obsidian_cyber', accentColor: '', legSpread: 1.0, armorBulk: 1.0, hasMissilePods: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Arctic Light Scout',
            values: { colorway: 'arctic_recon', accentColor: '', legSpread: 0.85, armorBulk: 0.85, hasMissilePods: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Crimson Siege Widow',
            values: { colorway: 'crimson_widow', accentColor: '', legSpread: 1.2, armorBulk: 1.15, hasMissilePods: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Stalker',
            values: { colorway: 'obsidian_cyber', accentColor: '#00E5FF', legSpread: 1.05, armorBulk: 1.0, hasMissilePods: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Recon Strider',
            values: { colorway: 'arctic_recon', accentColor: '#FF9E2C', legSpread: 1.15, armorBulk: 0.9, hasMissilePods: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['cyber_pilot_exo_suit', 'arachnid_recon_drone', 'mecha_plasma_cell_crate', 'tactical_walker_bay'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildMechanicalLeg, buildTelescopingPiston, buildElevatedTurret,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_cyber', 'arctic_recon', 'crimson_widow'], 'obsidian_cyber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const legSpread = clamp(options.legSpread, 0.85, 1.2, 1.0);
    const armorBulk = clamp(options.armorBulk, 0.85, 1.15, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, legSpread, armorBulk, hasMissilePods, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        sceneTags: meta.sceneTags,
        colorway
    });

    const PALETTES = {
        obsidian_cyber: { armor: '#38414E', trim: '#566375', frame: '#232830', chrome: '#C0CCD8', seat: '#3E2E26', glow: '#00E5FF', stripe: '#FF9E2C' },
        arctic_recon: { armor: '#D8E2EC', trim: '#6B7A8C', frame: '#2E3540', chrome: '#CFDCE8', seat: '#463A32', glow: '#00E5FF', stripe: '#2F6FD6' },
        crimson_widow: { armor: '#B5303C', trim: '#3A3E48', frame: '#22262E', chrome: '#D4A24C', seat: '#3B2822', glow: '#FF3B6B', stripe: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_cyber;
    const glowHex = resolveHex(accentColor, pal.glow);

    const hipYVal = 1.02 * S;
    const hullWVal = 1.08 * S * armorBulk;
    const hullHVal = 0.40 * S * armorBulk;
    const hullDVal = 1.38 * S;
    const footPadHVal = 0.10 * S;

    const L = strictLayout({
        S,
        armorBulk,
        legSpread,
        hipY: hipYVal,
        hullW: hullWVal,
        hullH: hullHVal,
        hullD: hullDVal,
        abdomenW: 0.92 * S * armorBulk,
        abdomenH: 0.48 * S * armorBulk,
        abdomenD: 0.82 * S,
        abdomenZ: -0.92 * S,
        abdomenY: 0.14 * S,
        driverSeatZ: 0.28 * S,
        driverSeatTopY: hullHVal * 0.5 + 0.085 * S,
        turretZ: -0.34 * S,
        coxaR: 0.56 * S * armorBulk,
        kneeR: 1.12 * S * legSpread,
        footR: 1.62 * S * legSpread,
        footPadH: footPadHVal,
        barrelLen: 0.98 * S,
        hasMissilePods
    });

    const matArmor = makeMat('mat_arachnid_armor', 'primary_surface', {
        color: pal.armor,
        roughness: 0.25,
        metalness: 0.24,
        microKind: 'panel_lines',
        weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matTrim = makeMat('mat_arachnid_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.34,
        metalness: 0.32,
        microKind: 'carbon_weave'
    });
    const matFrame = makeMat('mat_arachnid_frame', 'metal_hardware', {
        color: pal.frame,
        roughness: 0.44,
        metalness: 0.54,
        hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_arachnid_chrome', 'metal_hardware', {
        color: pal.chrome,
        roughness: 0.18,
        metalness: 0.58,
        hdrMetalness: 0.92
    });
    const matRubber = makeMat('mat_arachnid_rubber', 'secondary_trim', {
        color: '#252930',
        roughness: 0.86,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matSeat = makeMat('mat_arachnid_seat', 'cloth_accent', {
        color: pal.seat,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matGlass = makeMat('mat_arachnid_optic_glass', 'glass_clear', {
        color: '#8FD3F4',
        roughness: 0.10,
        metalness: 0.18,
        transparent: true,
        opacity: 0.62,
        depthWrite: false
    });
    const matGlow = makeMat('mat_arachnid_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.08,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const unitDecalMat = makeCanvasDecal('decal_arachnid_unit', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.08);
        ctx.fillRect(w * 0.08, h * 0.78, w * 0.84, h * 0.06);
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = Math.max(4, w * 0.014);
        ctx.strokeRect(w * 0.10, h * 0.28, w * 0.80, h * 0.44);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.22)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARACHNID-06', w * 0.5, h * 0.45, w * 0.74);
        ctx.fillStyle = glowHex;
        ctx.font = `bold ${Math.round(h * 0.11)}px monospace`;
        ctx.fillText('CYBER-WALKER MK.IV', w * 0.5, h * 0.63, w * 0.74);
    }, { width: 512, height: 256, roughness: 0.36, metalness: 0.1, transparent: true });

    const hudDecalMat = makeCanvasDecal('decal_arachnid_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0D1724';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 4;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.arc(w * 0.32, h * 0.52, h * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.32, h * 0.20);
        ctx.lineTo(w * 0.32, h * 0.84);
        ctx.moveTo(w * 0.14, h * 0.52);
        ctx.lineTo(w * 0.50, h * 0.52);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('GAIT: HEX-6', w * 0.56, h * 0.36, w * 0.38);
        ctx.fillText('TURRET: RDY', w * 0.56, h * 0.56, w * 0.38);
        ctx.fillStyle = '#FF9E2C';
        ctx.fillText('CORE: 98%', w * 0.56, h * 0.76, w * 0.38);
    }, {
        width: 512,
        height: 256,
        roughness: 0.16,
        metalness: 0.06,
        transparent: false,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_cyber;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_arachnid_armor) matByName.mat_arachnid_armor.color.set(p.armor);
        if (matByName.mat_arachnid_trim) matByName.mat_arachnid_trim.color.set(p.trim);
        if (matByName.mat_arachnid_frame) matByName.mat_arachnid_frame.color.set(p.frame);
        if (matByName.mat_arachnid_chrome) matByName.mat_arachnid_chrome.color.set(p.chrome);
        if (matByName.mat_arachnid_seat) matByName.mat_arachnid_seat.color.set(p.seat);
        if (matByName.mat_arachnid_glow) {
            matByName.mat_arachnid_glow.color.set(g);
            setDayEmissive(matByName.mat_arachnid_glow, g, 0.38);
            setNightEmissive(matByName.mat_arachnid_glow, g, 1.55);
        }
        if (matByName.decal_arachnid_hud) {
            setDayEmissive(matByName.decal_arachnid_hud, g, 0.35);
            setNightEmissive(matByName.decal_arachnid_hud, g, 1.25);
        }
    });

    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-16, 16], z: [-12, 12] }
    }));

    const underChassis = makeMesh(
        'mech_inner_chassis',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.88, L.hullH * 0.62, L.hullD * 0.92, 0.04 * S, 2, 2.45)),
        matFrame
    );
    underChassis.position.set(0, -L.hullH * 0.24, -0.04 * S);
    chassisPivot.add(underChassis);

    const prosomaHull = markNamedPart(makeMesh(
        'mech_prosoma_hull',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW, L.hullH, L.hullD, 0.065 * S, 2, 2.55)),
        matArmor
    ));
    chassisPivot.add(prosomaHull);

    const noseCowl = makeMesh(
        'mech_nose_cowl',
        bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.72, L.hullH * 0.68, 0.36 * S, 0.05 * S, 2, 2.45, 0.84)),
        matTrim
    );
    noseCowl.position.set(0, -0.02 * S, L.hullD * 0.5 + 0.08 * S);
    chassisPivot.add(noseCowl);

    // 4-eye cybernetic arachnid optic array on nose
    const opticBar = makeMesh(
        'arachnid_optic_bar',
        makeRecessedPanel(L.hullW * 0.54, 0.14 * S, 0.10 * S, 0.022 * S, 0.045 * S, 0.01 * S),
        matFrame
    );
    opticBar.position.set(0, 0.01 * S, L.hullD * 0.5 + 0.22 * S);
    chassisPivot.add(opticBar);

    const opticOffsets = [
        { x: -0.095 * S, y: 0.015 * S, rOptic: 0.042 * S, tag: 'main_r' },
        { x: 0.095 * S, y: 0.015 * S, rOptic: 0.042 * S, tag: 'main_l' },
        { x: -0.205 * S, y: -0.005 * S, rOptic: 0.028 * S, tag: 'aux_r' },
        { x: 0.205 * S, y: -0.005 * S, rOptic: 0.028 * S, tag: 'aux_l' }
    ];
    for (const o of opticOffsets) {
        const lensGeo = makeLatheProfile(
            [[0, 0], [o.rOptic, 0], [o.rOptic, 0.022 * S], [o.rOptic * 0.78, 0.036 * S], [0, 0.036 * S]],
            12
        );
        lensGeo.rotateX(Math.PI * 0.5);
        const lens = makeMesh(`arachnid_eye_${o.tag}`, lensGeo, matGlow, false);
        lens.position.set(o.x, o.y, L.hullD * 0.5 + 0.245 * S);
        chassisPivot.add(lens);
    }

    // Twin forward cybernetic mandibles / chelicerae bumpers
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const mandiblePts = [
            [sgn * 0.24 * S, -0.08 * S, L.hullD * 0.5 + 0.10 * S],
            [sgn * 0.30 * S, -0.11 * S, L.hullD * 0.5 + 0.30 * S],
            [sgn * 0.16 * S, -0.13 * S, L.hullD * 0.5 + 0.44 * S]
        ];
        const mandible = makeMesh(
            `arachnid_mandible_${side}`,
            makeTaperedTube(mandiblePts, [0.052 * S, 0.040 * S, 0.018 * S], 10, 8, { profile: 'd_trim' }),
            matFrame
        );
        chassisPivot.add(mandible);
    }

    // Forward open rider saddle, lumbar backrest, handlebars & HUD console
    const saddleBase = makeMesh(
        'rider_saddle_base',
        bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.09 * S, 0.50 * S, 0.025 * S, 2, 2.4)),
        matTrim
    );
    saddleBase.position.set(0, L.hullH * 0.5 + 0.025 * S, L.driverSeatZ);
    chassisPivot.add(saddleBase);

    const saddleCushion = makeMesh(
        'rider_saddle_cushion',
        makeRoundedBox(0.40 * S, 0.075 * S, 0.42 * S, 0.03 * S, 2, 2.2),
        matSeat
    );
    saddleCushion.position.set(0, L.hullH * 0.5 + 0.075 * S, L.driverSeatZ);
    chassisPivot.add(saddleCushion);

    const saddleBackrest = makeMesh(
        'rider_saddle_backrest',
        bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.09 * S, 0.025 * S, 2, 2.4)),
        matSeat
    );
    saddleBackrest.position.set(0, L.hullH * 0.5 + 0.17 * S, L.driverSeatZ - 0.22 * S);
    saddleBackrest.rotation.x = -0.18;
    chassisPivot.add(saddleBackrest);

    const hudPylon = makeMesh(
        'rider_hud_pylon',
        bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.14 * S, 0.025 * S, 2, 2.45)),
        matFrame
    );
    hudPylon.position.set(0, L.hullH * 0.5 + 0.12 * S, L.driverSeatZ + 0.34 * S);
    hudPylon.rotation.x = 0.22;
    chassisPivot.add(hudPylon);

    const hudScreenHousing = makeMesh(
        'rider_hud_housing',
        makeRecessedPanel(0.38 * S, 0.20 * S, 0.06 * S, 0.02 * S, 0.02 * S, 0.008 * S, { face: '-z' }),
        matTrim
    );
    hudScreenHousing.position.set(0, L.hullH * 0.5 + 0.27 * S, L.driverSeatZ + 0.38 * S);
    hudScreenHousing.rotation.x = 0.36;
    chassisPivot.add(hudScreenHousing);

    mountSurfaceDecal('rider_hud_screen', hudScreenHousing, hudDecalMat, [0.32 * S, 0.15 * S], {
        face: '-z',
        surfaceOffset: 0.0045,
        insideRecess: true,
        recessDepth: 0.018 * S,
        parent: hudScreenHousing
    });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        makeStrutBetween(
            `rider_handlebar_${side}`,
            [sgn * 0.10 * S, L.hullH * 0.5 + 0.21 * S, L.driverSeatZ + 0.34 * S],
            [sgn * 0.29 * S, L.hullH * 0.5 + 0.24 * S, L.driverSeatZ + 0.23 * S],
            [0.022 * S, 0.018 * S],
            matChrome,
            { parent: chassisPivot }
        );
        const grip = makeMesh(
            `rider_grip_${side}`,
            makeRoundedBox(0.11 * S, 0.045 * S, 0.045 * S, 0.016 * S, 2, 2.2),
            matRubber
        );
        grip.position.set(sgn * 0.31 * S, L.hullH * 0.5 + 0.24 * S, L.driverSeatZ + 0.22 * S);
        grip.rotation.y = sgn * 0.38;
        chassisPivot.add(grip);

        const stirrupPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, chassisPivot, [sgn * 0.34 * S, -0.02 * S, L.driverSeatZ + 0.08 * S], {
            role: 'rider_stirrup',
            order: 'XYZ',
            axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-12, 18] }
        });
        const stirrupArm = makeMesh(
            `stirrup_arm_${side}`,
            makeRoundedBox(0.05 * S, 0.18 * S, 0.05 * S, 0.012 * S, 1, 2.4),
            matFrame
        );
        stirrupArm.position.set(0, -0.08 * S, 0);
        const stirrupPeg = makeMesh(
            `stirrup_peg_${side}`,
            makeRoundedBox(0.14 * S, 0.036 * S, 0.09 * S, 0.01 * S, 2, 2.3),
            matRubber
        );
        stirrupPeg.position.set(sgn * 0.05 * S, -0.16 * S, 0);
        stirrupPivot.add(stirrupArm, stirrupPeg);
        addSocket(`stirrup_${side}`, stirrupPivot, [sgn * 0.05 * S, -0.14 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
    }

    // Rear Arachnid Abdomen (Opisthosoma Reactor Pod)
    const abdomenBridge = makeMesh(
        'mech_abdomen_bridge',
        bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.28 * S, 0.34 * S, 0.035 * S, 2, 2.4)),
        matFrame
    );
    abdomenBridge.position.set(0, 0.04 * S, -L.hullD * 0.5 - 0.05 * S);
    chassisPivot.add(abdomenBridge);

    const abdomenShell = markNamedPart(makeMesh(
        'mech_abdomen_carapace',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abdomenW, L.abdomenH, L.abdomenD, 0.09 * S, 2, 2.5, 0.86)),
        matArmor
    ));
    abdomenShell.position.set(0, L.abdomenY, L.abdomenZ);
    chassisPivot.add(abdomenShell);

    const abdomenCrownPlate = makeMesh(
        'mech_abdomen_crown',
        bakeConvexEdgeHighlight(makeRoundedBox(L.abdomenW * 0.76, 0.09 * S, L.abdomenD * 0.72, 0.03 * S, 2, 2.5)),
        matTrim
    );
    abdomenCrownPlate.position.set(0, L.abdomenY + L.abdomenH * 0.5 + 0.025 * S, L.abdomenZ - 0.02 * S);
    chassisPivot.add(abdomenCrownPlate);

    mountSurfaceDecal('abdomen_unit_marking', abdomenCrownPlate, unitDecalMat, [L.abdomenW * 0.56, L.abdomenD * 0.34], {
        face: '+y',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: abdomenCrownPlate
    });

    // Rear reactor energy core (core_pivot) & twin cooling vents on -Z
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chassisPivot, [0, L.abdomenY - 0.02 * S, L.abdomenZ - L.abdomenD * 0.5 - 0.01 * S], {
        role: 'energy_core',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    }));
    const coreRingGeo = makeLatheProfile(
        [[0, 0], [0.16 * S, 0], [0.16 * S, 0.05 * S], [0.11 * S, 0.08 * S], [0, 0.08 * S]],
        16
    );
    coreRingGeo.rotateX(-Math.PI * 0.5);
    const coreRing = makeMesh('reactor_core_bezel', coreRingGeo, matFrame);
    const coreOrbGeo = makeLatheProfile(
        [[0, 0], [0.10 * S, 0], [0.10 * S, 0.06 * S], [0.07 * S, 0.10 * S], [0, 0.10 * S]],
        14
    );
    coreOrbGeo.rotateX(-Math.PI * 0.5);
    const coreOrb = makeMesh('reactor_core_orb', coreOrbGeo, matGlow, false);
    const coreLensGeo = makeLatheProfile(
        [[0, 0.01 * S], [0.115 * S, 0.01 * S], [0.115 * S, 0.07 * S], [0.08 * S, 0.115 * S], [0, 0.115 * S]],
        14
    );
    coreLensGeo.rotateX(-Math.PI * 0.5);
    const coreLens = makeMesh('reactor_core_glass', coreLensGeo, matGlass, false);
    corePivot.add(coreRing, coreOrb, coreLens);

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const rearVent = makeMesh(
            `abdomen_vent_${side}`,
            makeRecessedPanel(0.22 * S, 0.16 * S, 0.08 * S, 0.02 * S, 0.035 * S, 0.008 * S, { face: '-z' }),
            matFrame
        );
        rearVent.position.set(sgn * 0.28 * S, L.abdomenY + 0.05 * S, L.abdomenZ - L.abdomenD * 0.5 + 0.01 * S);
        chassisPivot.add(rearVent);
    }

    // Macro Hero Asymmetry: Left-forward tactical comms antenna + Right-side armored battery pack (outside turret sweep)
    const commsBase = makeMesh(
        'asym_comms_base_l',
        bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.12 * S, 0.18 * S, 0.02 * S, 2, 2.4)),
        matFrame
    );
    commsBase.position.set(L.hullW * 0.5 + 0.04 * S, 0.08 * S, 0.42 * S);
    const commsWhip = makeMesh(
        'asym_comms_antenna_l',
        makeTaperedTube([[0, 0.04 * S, 0], [0.02 * S, 0.34 * S, -0.05 * S], [0.04 * S, 0.62 * S, -0.10 * S]], [0.016 * S, 0.010 * S, 0.005 * S], 8, 6),
        matChrome
    );
    commsWhip.position.set(L.hullW * 0.5 + 0.05 * S, 0.12 * S, 0.40 * S);
    chassisPivot.add(commsBase, commsWhip);

    const sideBattery = makeMesh(
        'asym_battery_pack_r',
        bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.20 * S, 0.34 * S, 0.03 * S, 2, 2.45)),
        matTrim
    );
    sideBattery.position.set(-L.hullW * 0.5 - 0.06 * S, 0.02 * S, 0.24 * S);
    const batteryStrip = makeMesh(
        'asym_battery_strip_r',
        makeRoundedBox(0.03 * S, 0.04 * S, 0.22 * S, 0.008 * S, 1, 2.2),
        matGlow,
        false
    );
    batteryStrip.position.set(-L.hullW * 0.5 - 0.135 * S, 0.05 * S, 0.24 * S);
    chassisPivot.add(sideBattery, batteryStrip);

    // 6 Articulated Cybernetic Arachnid Legs (buildMechanicalLeg + buildTelescopingPiston)
    let sampleLegLen = 1.2;
    const legSpecs = [
        ['l', 1, 38, 1.02],
        ['l', 2, 90, 0.96],
        ['l', 3, 142, 1.04],
        ['r', 1, -38, 1.02],
        ['r', 2, -90, 0.96],
        ['r', 3, -142, 1.04]
    ];
    for (const [side, idx, degA, rMult] of legSpecs) {
        const rad = (degA * Math.PI) / 180;
        const sx = Math.sin(rad);
        const cz = Math.cos(rad);
        const zBias = idx === 1 ? 0.16 * S : idx === 3 ? -0.22 * S : -0.04 * S;

        const leg = buildMechanicalLeg(`leg_${side}${idx}`, chassisPivot, {
            coxaPos: [sx * L.coxaR, -0.05 * S, cz * L.coxaR + zBias],
            kneePos: [sx * L.kneeR * rMult, 0.36 * S, cz * L.kneeR * rMult + zBias],
            footPos: [sx * L.footR * rMult, -L.hipY + L.footPadH * 0.5, cz * L.footR * rMult + zBias]
        });
        sampleLegLen = leg.legLength;

        const coxaDrum = makeMesh(
            `coxa_housing_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 0.22 * S, 0.035 * S, 2, 2.5)),
            matFrame
        );
        leg.coxaPivot.add(coxaDrum);

        makeStrutBetween(`femur_strut_${side}${idx}`, [0, 0, 0], leg.femurEndLocal, [0.075 * S, 0.062 * S], matFrame, { parent: leg.femurHost });

        const femurPitch = -Math.atan2(leg.femurEndLocal[1], Math.max(1e-4, leg.femurEndLocal[2]));
        const femurArmor = makeMesh(
            `femur_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S * L.armorBulk, 0.14 * S * L.armorBulk, leg.femurLength * 0.72, 0.03 * S, 2, 2.55)),
            matArmor
        );
        femurArmor.position.set(0, leg.femurEndLocal[1] * 0.5 + 0.045 * S, leg.femurEndLocal[2] * 0.5);
        femurArmor.rotation.x = femurPitch;
        leg.femurHost.add(femurArmor);

        const kneeJointDrum = makeMesh(
            `knee_drum_${side}${idx}`,
            makeRoundedBox(0.18 * S, 0.16 * S, 0.18 * S, 0.04 * S, 2, 2.4),
            matFrame
        );
        const kneeCrest = makeMesh(
            `knee_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S * L.armorBulk, 0.18 * S, 0.22 * S, 0.035 * S, 2, 2.55)),
            matTrim
        );
        kneeCrest.position.set(0, 0.06 * S, 0.05 * S);
        leg.kneePivot.add(kneeJointDrum, kneeCrest);

        makeStrutBetween(`tibia_strut_${side}${idx}`, [0, 0, 0], leg.footEndLocal, [0.062 * S, 0.044 * S], matFrame, { parent: leg.kneePivot });

        const tibiaTilt = Math.atan2(leg.footEndLocal[2], Math.max(1e-4, -leg.footEndLocal[1]));
        const tibiaArmor = makeMesh(
            `tibia_armor_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S * L.armorBulk, leg.tibiaLength * 0.54, 0.15 * S, 0.025 * S, 2, 2.55)),
            matArmor
        );
        tibiaArmor.position.set(leg.footEndLocal[0] * 0.5, leg.footEndLocal[1] * 0.5 + 0.04 * S, leg.footEndLocal[2] * 0.5 + 0.05 * S);
        tibiaArmor.rotation.x = -tibiaTilt;

        const footPad = makeMesh(
            `foot_pad_${side}${idx}`,
            makeRoundedBox(0.22 * S, L.footPadH, 0.28 * S, 0.025 * S, 2, 2.4),
            matRubber
        );
        footPad.position.set(leg.footEndLocal[0], leg.footEndLocal[1], leg.footEndLocal[2]);

        const footClaw = makeMesh(
            `foot_claw_${side}${idx}`,
            bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.075 * S, 0.13 * S, 0.02 * S, 2, 2.5)),
            matTrim
        );
        footClaw.position.set(leg.footEndLocal[0], leg.footEndLocal[1] - 0.01 * S, leg.footEndLocal[2] + 0.14 * S);
        leg.kneePivot.add(tibiaArmor, footPad, footClaw);

        buildTelescopingPiston(
            `knee_piston_${side}${idx}`,
            leg.femurHost,
            [0, leg.femurEndLocal[1] * 0.44 - 0.075 * S, leg.femurEndLocal[2] * 0.44],
            leg.kneePivot,
            [0, leg.footEndLocal[1] * 0.36, leg.footEndLocal[2] * 0.36],
            [0.034 * S, 0.019 * S],
            { cylinder: matFrame, rod: matChrome }
        );
    }

    // Self-Shot-Safe Elevated Rear Pulse Turret (clears seated 1.75m vinyl_chibi rider)
    const turret = buildElevatedTurret(chassisPivot, {
        baseY: L.hullH * 0.5 - 0.02 * S,
        turretZ: L.turretZ,
        driverSeatTopY: L.driverSeatTopY,
        driverSeatZ: L.driverSeatZ,
        openSeatRider: true,
        scale: S,
        recoilStroke: 0.18 * S
    }, { frame: matFrame, trim: matTrim, armor: matArmor });

    const receiverW = Math.min(0.32 * S, turret.cradleInnerHalfW * 1.82);
    const turretReceiver = markNamedPart(makeMesh(
        'turret_pulse_receiver',
        bakeConvexEdgeHighlight(makeRoundedBox(receiverW, 0.22 * S, 0.62 * S, 0.035 * S, 2, 2.55)),
        matArmor
    ));
    turretReceiver.position.set(0, 0.02 * S, -0.06 * S);
    turret.barrelPitch.add(turretReceiver);

    const turretOpticPod = makeMesh(
        'turret_target_optic',
        makeRecessedPanel(0.14 * S, 0.10 * S, 0.16 * S, 0.02 * S, 0.04 * S, 0.008 * S),
        matFrame
    );
    turretOpticPod.position.set(0, 0.16 * S, 0.06 * S);
    const turretOpticLens = makeMesh(
        'turret_optic_lens',
        makeRoundedBox(0.09 * S, 0.055 * S, 0.03 * S, 0.01 * S, 1, 2.2),
        matGlow,
        false
    );
    turretOpticLens.position.set(0, 0.16 * S, 0.135 * S);
    turret.barrelPitch.add(turretOpticPod, turretOpticLens);

    // Twin coaxial pulse cannon barrels on recoilPivot
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const barrelGeo = makeLatheProfile(
            [
                [0, 0],
                [0.046 * S, 0],
                [0.046 * S, L.barrelLen * 0.35],
                [0.034 * S, L.barrelLen * 0.90],
                [0.048 * S, L.barrelLen * 0.92],
                [0.048 * S, L.barrelLen],
                [0.026 * S, L.barrelLen],
                [0, L.barrelLen]
            ],
            12
        );
        barrelGeo.rotateX(Math.PI * 0.5);
        const barrelMesh = makeMesh(`pulse_barrel_${side}`, barrelGeo, matFrame);
        barrelMesh.position.set(sgn * receiverW * 0.26, 0.02 * S, 0.18 * S);
        turret.recoilPivot.add(barrelMesh);
    }

    const barrelShroud = makeMesh(
        'pulse_barrel_shroud',
        bakeConvexEdgeHighlight(makeRoundedBox(receiverW * 0.88, 0.11 * S, L.barrelLen * 0.42, 0.02 * S, 2, 2.5)),
        matTrim
    );
    barrelShroud.position.set(0, 0.02 * S, 0.36 * S);
    turret.recoilPivot.add(barrelShroud);

    // Structure knob: twin cheek micro-missile pods + rear dorsal stabilizer fins
    if (L.hasMissilePods) {
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const podX = sgn * (turret.cradleInnerHalfW + 0.16 * S);
            const podOffset = makeOffsetGroup(turret.turretYaw, `missile_pod_${side}_offset`, { pos: [podX, turret.trunnionY - turret.turretY, -0.02 * S] });
            const podBox = makeMesh(
                `missile_pod_${side}`,
                makeRecessedPanel(0.20 * S, 0.20 * S, 0.38 * S, 0.026 * S, 0.07 * S, 0.01 * S),
                matArmor
            );
            podOffset.add(podBox);

            for (const wy of [-0.042 * S, 0.042 * S]) {
                for (const wx of [-0.042 * S, 0.042 * S]) {
                    const warheadGeo = makeLatheProfile(
                        [[0, 0], [0.026 * S, 0], [0.026 * S, 0.03 * S], [0, 0.065 * S]],
                        8
                    );
                    warheadGeo.rotateX(Math.PI * 0.5);
                    const warhead = makeMesh(`missile_tip_${side}_${wx > 0 ? 'a' : 'b'}_${wy > 0 ? 't' : 'b'}`, warheadGeo, matChrome);
                    warhead.position.set(wx, wy, 0.13 * S);
                    podOffset.add(warhead);
                }
            }

            const dorsalFin = makeMesh(
                `abdomen_stabilizer_fin_${side}`,
                bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.24 * S, 0.36 * S, 0.018 * S, 2, 2.5)),
                matTrim
            );
            dorsalFin.position.set(sgn * (L.abdomenW * 0.42), L.abdomenY + L.abdomenH * 0.46, L.abdomenZ - 0.06 * S);
            dorsalFin.rotation.z = -sgn * 0.26;
            chassisPivot.add(dorsalFin);
        }
    }

    // Standard Sockets
    addSocket('turret_muzzle', turret.recoilPivot, [0, 0.02 * S, L.barrelLen + 0.20 * S], [0, 0, 0], { accepts: ['vfx_muzzle'] });
    addSocket('driver_seat', chassisPivot, [0, L.driverSeatTopY, L.driverSeatZ], [0, 0, 0], { accepts: ['character_rider', 'character_driver'] });
    addSocket('thruster_fx', corePivot, [0, 0, -0.12 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    // Analytical Physics Colliders (3 total)
    addAutoCollider(prosomaHull, { name: 'col_arachnid_prosoma', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    addCollider({
        name: 'col_arachnid_abdomen',
        type: 'box',
        parentNode: chassisPivot,
        center: [0, L.abdomenY, L.abdomenZ],
        halfExtents: [L.abdomenW * 0.52, L.abdomenH * 0.54, L.abdomenD * 0.52],
        layer: 'vehicle'
    });
    addCollider({
        name: 'col_arachnid_turret',
        type: 'box',
        parentNode: turret.turretYaw,
        center: [0, (turret.trunnionY - turret.turretY) + 0.04 * S, 0],
        halfExtents: [0.38 * S, 0.22 * S, 0.42 * S],
        layer: 'vehicle'
    });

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
            stridePhaseCount: 6
        }
    });
}