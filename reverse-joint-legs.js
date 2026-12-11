// Asset: reverse_joint_legs | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: rotary_mechanism
// Digitigrade reverse-joint mech lower chassis with waist slew mount & dual hydraulic pistons

export const meta = {
    id: 'reverse_joint_legs',
    name: 'Reverse Joint Legs',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'rotary_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.35, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'articulated_walker', 'modular_chassis', 'jump_boosters'],
    sceneTags: ['mech', 'reverse_joint', 'digitigrade', 'legs', 'walker', 'scifi', 'mecha'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tactical_olive', options: ['tactical_olive', 'arctic_titan', 'crimson_ace', 'industrial_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        stanceDepth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasJumpBoosters: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Strider', values: { colorway: 'tactical_olive', accentColor: '', stanceDepth: 1.0, armorBulk: 1.0, hasJumpBoosters: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Striker', values: { colorway: 'arctic_titan', accentColor: '', stanceDepth: 0.85, armorBulk: 0.85, hasJumpBoosters: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Jumper', values: { colorway: 'crimson_ace', accentColor: '', stanceDepth: 1.15, armorBulk: 1.2, hasJumpBoosters: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Ops Spec', values: { colorway: 'arctic_titan', accentColor: '#00E5FF', stanceDepth: 1.05, armorBulk: 1.0, hasJumpBoosters: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Industrial Loader', values: { colorway: 'industrial_amber', accentColor: '#FF9E2C', stanceDepth: 1.2, armorBulk: 0.9, hasJumpBoosters: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mech_core_torso', 'mech_railgun_arm', 'mech_shoulder_missile_pod', 'mech_hangar_gantry'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        buildMechanicalLeg, buildTelescopingPiston, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tactical_olive', 'arctic_titan', 'crimson_ace', 'industrial_amber'], 'tactical_olive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const stanceDepth = clamp(options.stanceDepth, 0.85, 1.2, 1.0);
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasJumpBoosters = options.hasJumpBoosters !== undefined ? Boolean(options.hasJumpBoosters) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, stanceDepth, armorBulk, hasJumpBoosters, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        tactical_olive: { armor: '#556B45', trim: '#3D4738', frame: '#2E343E', chrome: '#B8C4D0', rubber: '#262A30', glow: '#FF9E2C', stripe: '#D4A24C' },
        arctic_titan: { armor: '#DCE4EC', trim: '#6C7D8E', frame: '#323A45', chrome: '#C8D4E0', rubber: '#282E36', glow: '#00E5FF', stripe: '#2F6FD6' },
        crimson_ace: { armor: '#B8333D', trim: '#3C272B', frame: '#252932', chrome: '#D4A24C', rubber: '#22252B', glow: '#FF3B6B', stripe: '#F2C14E' },
        industrial_amber: { armor: '#D68A28', trim: '#4B4F56', frame: '#2B3038', chrome: '#B8C4D0', rubber: '#23272D', glow: '#00E5FF', stripe: '#252932' }
    };
    const pal = PALETTES[colorway] || PALETTES.tactical_olive;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S, stanceDepth, armorBulk, hasJumpBoosters,
        hipY: 1.72 * S,
        pelvisW: 0.82 * S * (0.92 + 0.08 * armorBulk),
        pelvisH: 0.36 * S,
        pelvisD: 0.72 * S * (0.94 + 0.06 * armorBulk),
        waistY: 0.25 * S,
        waistDeckH: 0.14 * S,
        rSlew: 0.31 * S,
        hipHalfW: 0.48 * S,
        kneeHalfW: 0.56 * S,
        footHalfW: 0.54 * S,
        kneeDropY: -0.74 * S,
        kneeBackZ: -0.44 * S * stanceDepth,
        footFwdZ: 0.14 * S * stanceDepth,
        footH: 0.13 * S,
        soleH: 0.055 * S,
        rHock: 0.125 * S * (0.92 + 0.08 * armorBulk),
        rNozzle: 0.085 * S,
        rDrum: 0.095 * S
    });

    const sm = roleProfile.smoothness || 2.55;
    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.26, metalness: 0.22, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.28, microKind: 'panel_lines', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const decalPelvisMat = makeCanvasDecal('decal_pelvis_stencil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.12, w * 0.84, h * 0.12);
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.28)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RJ-04', w * 0.5, h * 0.56, w * 0.82);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.22, h * 0.80, w * 0.56, h * 0.06);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

    const decalThighMat = makeCanvasDecal('decal_thigh_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo(w * (0.08 + i * 0.22), h * 0.18);
            ctx.lineTo(w * (0.20 + i * 0.22), h * 0.18);
            ctx.lineTo(w * (0.12 + i * 0.22), h * 0.42);
            ctx.lineTo(w * (0.00 + i * 0.22), h * 0.42);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.24)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('HYD-LOCK', w * 0.5, h * 0.72, w * 0.86);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.1 });

    const decalWaistMat = makeCanvasDecal('decal_waist_ring', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.015;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.74, cy + Math.sin(a) * r * 0.74);
            ctx.lineTo(cx + Math.cos(a) * r * 0.96, cy + Math.sin(a) * r * 0.96);
            ctx.stroke();
        }
        ctx.fillStyle = '#EEF5FB';
        ctx.font = `bold ${Math.round(h * 0.12)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TORSO LOCK', cx, cy + r * 0.48, w * 0.62);
    }, { width: 512, height: 512, clipCircle: true, roughness: 0.4, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_chrome) matByName.mat_mech_chrome.color.set(p.chrome);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.35);
            setNightEmissive(matByName.mat_mech_glow, g, 1.55);
        }
    });

    // ---- 1. Pelvis Chassis Root ----
    const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, L.hipY, 0], {
        role: 'mech_chassis', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-14, 14], y: [-18, 18], z: [-10, 10] }
    }));

    const pelvisHull = markNamedPart(makeMesh('pelvis_core_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.048 * S, 2, sm), 0.12), matArmor));
    chassisPivot.add(pelvisHull);

    const underFrame = makeMesh('pelvis_under_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW * 0.78, 0.18 * S, L.pelvisD * 0.72, 0.028 * S, 2, sm), 0.08), matFrame);
    underFrame.position.set(0, -L.pelvisH * 0.44, -0.02 * S);
    chassisPivot.add(underFrame);

    const codpiece = markNamedPart(makeMesh('pelvis_front_codpiece', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * armorBulk, 0.42 * S, 0.26 * S, 0.036 * S, { segments: 2, smoothness: sm, taper: 1.24, taperAnchor: 'bottom' }), 0.12), matArmor));
    codpiece.position.set(0, -0.08 * S, L.pelvisD * 0.44);
    chassisPivot.add(codpiece);
    mountSurfaceDecal('pelvis_unit_decal', codpiece, decalPelvisMat, [0.22 * S, 0.11 * S], { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.04 * S] });

    const codVent = makeMesh('pelvis_codpiece_vent', makeRecessedPanel(0.20 * S, 0.12 * S, 0.06 * S, 0.022 * S, 0.035 * S, 0.008 * S, { upAxis: '+z' }), matTrim);
    codVent.position.set(0, -0.17 * S, L.pelvisD * 0.44 + 0.12 * S);
    chassisPivot.add(codVent);

    const statusStrip = makeMesh('pelvis_status_strip', makeRoundedBox(0.18 * S, 0.032 * S, 0.04 * S, 0.008 * S, 1, 2.5), matGlow, false);
    statusStrip.position.set(0, 0.09 * S, L.pelvisD * 0.5 + 0.02 * S);
    chassisPivot.add(statusStrip);

    const hipAxle = makeMesh('hip_axle_shaft', makeLatheProfile([[0, -L.hipHalfW], [0.09 * S, -L.hipHalfW], [0.09 * S, L.hipHalfW], [0, L.hipHalfW]], 12), matFrame);
    hipAxle.rotation.z = Math.PI * 0.5;
    hipAxle.position.set(0, -0.06 * S, 0.02 * S);
    chassisPivot.add(hipAxle);

    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const skirt = makeMesh(`hip_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S * armorBulk, 0.28 * S, 0.48 * S, 0.024 * S, 2, sm), 0.12), matTrim);
        skirt.position.set(sgn * (L.pelvisW * 0.5 + 0.03 * S), -0.02 * S, 0.02 * S);
        skirt.rotation.z = -sgn * 0.16;
        chassisPivot.add(skirt);
        void idx;
    }

    // Rear power pack & exhausts (back-3/4 detail)
    const rearPack = markNamedPart(makeMesh('pelvis_rear_pack', bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.30 * S, 0.28 * S, 0.036 * S, 2, sm), 0.10), matTrim));
    rearPack.position.set(0, 0.02 * S, -L.pelvisD * 0.5 - 0.09 * S);
    chassisPivot.add(rearPack);

    const rearVent = makeMesh('pelvis_rear_vent', makeRecessedPanel(0.38 * S, 0.14 * S, 0.06 * S, 0.022 * S, 0.035 * S, 0.008 * S, { upAxis: '-z' }), matFrame);
    rearVent.position.set(0, 0.04 * S, -L.pelvisD * 0.5 - 0.22 * S);
    chassisPivot.add(rearVent);

    const nozzleGeo = makeLatheProfile([
        [0, 0], [L.rNozzle * 0.72, 0], [L.rNozzle * 0.60, 0.06 * S],
        [L.rNozzle, 0.15 * S], [L.rNozzle * 0.80, 0.15 * S], [L.rNozzle * 0.48, 0.05 * S], [0, 0.05 * S]
    ], 14);
    nozzleGeo.rotateX(-Math.PI * 0.5);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exhaust = makeMesh(`rear_exhaust_${tag}`, nozzleGeo, matFrame);
        exhaust.position.set(sgn * 0.18 * S, -0.08 * S, -L.pelvisD * 0.5 - 0.18 * S);
        exhaust.rotation.x = 0.24;
        chassisPivot.add(exhaust);
        if (!hasJumpBoosters) {
            addSocket(`thruster_fx_${sgn > 0 ? 1 : 2}`, chassisPivot, [sgn * 0.18 * S, -0.12 * S, -L.pelvisD * 0.5 - 0.33 * S], [0.24, Math.PI, 0], { accepts: ['vfx_thruster'] });
        }
    }

    // Hero Asymmetry: right-hip tactical capacitor drum & low-profile rear comm stub (below waist slew sweep)
    const drumGeo = makeLatheProfile([[0, -0.11 * S], [L.rDrum, -0.11 * S], [L.rDrum, 0.11 * S], [0, 0.11 * S]], 14);
    drumGeo.rotateX(Math.PI * 0.5);
    const hipDrum = makeMesh('hip_tactical_drum_r', drumGeo, matTrim);
    hipDrum.position.set(-L.pelvisW * 0.5 - 0.06 * S, -0.09 * S, -0.18 * S);
    chassisPivot.add(hipDrum);
    drumGeo.dispose();

    const commStub = makeMesh('hip_comms_stub_r', makeRoundedBox(0.032 * S, 0.22 * S, 0.032 * S, 0.008 * S, 1, 2.5), matFrame);
    commStub.position.set(-L.pelvisW * 0.42, -0.02 * S, -L.pelvisD * 0.5 - 0.18 * S);
    commStub.rotation.x = -0.35;
    chassisPivot.add(commStub);

    // ---- 2. Waist Slew Ring & Rotating Torso Mount (rotary_mechanism contract) ----
    const slewGeo = makeLatheProfile([
        [0, 0], [L.rSlew, 0], [L.rSlew, 0.055 * S], [L.rSlew * 0.90, 0.09 * S], [0, 0.09 * S]
    ], 18);
    const slewRing = markNamedPart(makeMesh('waist_slew_ring', slewGeo, matFrame));
    slewRing.position.set(0, L.pelvisH * 0.5 - 0.015 * S, 0);
    chassisPivot.add(slewRing);
    slewGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', chassisPivot, [0, L.waistY, 0], {
        role: 'turret_yaw', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));

    const waistDeck = markNamedPart(makeMesh('waist_adapter_deck', bakeConvexEdgeHighlight(makeRoundedBox(0.60 * S, L.waistDeckH, 0.58 * S, 0.04 * S, 2, sm), 0.12), matArmor));
    turretYaw.add(waistDeck);
    mountSurfaceDecal('waist_deck_decal', waistDeck, decalWaistMat, [0.46 * S, 0.46 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    const coreRingGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.13 * S, 0.035 * S], [0, 0.035 * S]], 16);
    const coreRing = makeMesh('waist_core_conduit', coreRingGeo, matGlow, false);
    coreRing.position.set(0, L.waistDeckH * 0.5 - 0.008 * S, 0);
    turretYaw.add(coreRing);
    coreRingGeo.dispose();

    const clampOffsets = [['fl', 1, 1], ['fr', -1, 1], ['rl', 1, -1], ['rr', -1, -1]];
    for (const [cid, sx, sz] of clampOffsets) {
        const clampMesh = makeMesh(`waist_clamp_${cid}`, bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.07 * S, 0.10 * S, 0.016 * S, 1, 2.5), 0.10), matFrame);
        clampMesh.position.set(sx * 0.24 * S, L.waistDeckH * 0.5 + 0.015 * S, sz * 0.22 * S);
        turretYaw.add(clampMesh);
    }

    addSocket('top_stack', turretYaw, [0, L.waistDeckH * 0.5 + 0.035 * S, 0], [0, 0, 0], { accepts: ['weapon_ranged', 'character_rider'] });

    // ---- 3. Dual Articulated Reverse-Joint (Digitigrade) Mechanical Legs ----
    const hockDrumGeo = makeLatheProfile([
        [0, -0.10 * S], [L.rHock, -0.10 * S], [L.rHock * 1.04, -0.07 * S],
        [L.rHock * 1.04, 0.07 * S], [L.rHock, 0.10 * S], [0, 0.10 * S]
    ], 16);
    hockDrumGeo.rotateZ(Math.PI * 0.5);

    const ankleDrumGeo = makeLatheProfile([
        [0, -0.08 * S], [0.082 * S, -0.08 * S], [0.082 * S, 0.08 * S], [0, 0.08 * S]
    ], 14);
    ankleDrumGeo.rotateZ(Math.PI * 0.5);

    let sampleLegLen = 1.65 * S;
    const legRefs = {};

    for (const [sideIdx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leg = buildMechanicalLeg(`leg_${tag}`, chassisPivot, {
            coxaPos: [sgn * L.hipHalfW, -0.06 * S, 0.02 * S],
            kneePos: [sgn * L.kneeHalfW, L.kneeDropY, L.kneeBackZ],
            footPos: [sgn * L.footHalfW, -L.hipY + L.footH, L.footFwdZ],
            yawDeg: sgn * 4,
            includeFemurPivot: true,
            includeAnklePivot: true,
            coxaAxes: ['y', 'z'],
            coxaLimitsDeg: { y: [-18, 18], z: [-16, 16] },
            femurLimitsDeg: { x: [-48, 36] },
            kneeLimitsDeg: { x: [-55, 45] },
            ankleLimitsDeg: { x: [-35, 35], z: [-12, 12] }
        });
        legRefs[tag] = leg;
        sampleLegLen = leg.legLength;

        // Coxa Hip Housing
        const coxaDrum = makeMesh(`coxa_drum_${tag}`, hockDrumGeo, matFrame);
        leg.coxaPivot.add(coxaDrum);
        const coxaCap = makeMesh(`coxa_armor_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * armorBulk, 0.24 * S, 0.26 * S, 0.03 * S, 2, sm), 0.12), matArmor);
        coxaCap.position.set(sgn * 0.10 * S, 0.02 * S, 0);
        leg.coxaPivot.add(coxaCap);

        // Upper Reverse-Joint Femur (sweeps down & backward -Z with forward-cantilevered armor massing)
        const [fx, fy, fz] = leg.femurEndLocal;
        const femurAngleX = Math.atan2(-fz, -fy);

        makeStrutBetween(`femur_inner_beam_${tag}`, [0, 0, 0], leg.femurEndLocal, [0.088 * S, 0.072 * S], matFrame, { parent: leg.femurHost });

        const femurMainArmor = markNamedPart(makeMesh(`femur_main_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * armorBulk, leg.femurLength * 0.74, 0.28 * S * armorBulk, 0.038 * S, { segments: 2, smoothness: sm, taper: 1.18, taperAnchor: 'bottom' }), 0.12), matArmor));
        femurMainArmor.position.set(fx * 0.46, fy * 0.46, fz * 0.46 + 0.03 * S);
        femurMainArmor.rotation.x = femurAngleX;
        leg.femurHost.add(femurMainArmor);
        mountSurfaceDecal(`femur_decal_${tag}`, femurMainArmor, decalThighMat, [0.20 * S, 0.10 * S], { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045, offsetUV: [0, 0.06 * S] });

        const femurFwdGuard = makeMesh(`femur_forward_cantilever_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S * armorBulk, leg.femurLength * 0.48, 0.18 * S, 0.03 * S, 2, sm), 0.12), matTrim);
        femurFwdGuard.position.set(fx * 0.34, fy * 0.34 + 0.04 * S, fz * 0.34 + 0.16 * S);
        femurFwdGuard.rotation.x = femurAngleX - 0.18;
        leg.femurHost.add(femurFwdGuard);

        const femurSideVent = makeMesh(`femur_side_vent_${tag}`, makeRecessedPanel(0.05 * S, 0.20 * S, 0.16 * S, 0.02 * S, 0.028 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        femurSideVent.position.set(fx * 0.46 + sgn * (0.125 * S * armorBulk), fy * 0.46 - 0.06 * S, fz * 0.46 + 0.03 * S);
        femurSideVent.rotation.x = femurAngleX;
        leg.femurHost.add(femurSideVent);

        const femurRearSpine = makeMesh(`femur_rear_spine_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, leg.femurLength * 0.64, 0.12 * S, 0.02 * S, 1, 2.5), 0.10), matFrame);
        femurRearSpine.position.set(fx * 0.52, fy * 0.52, fz * 0.52 - 0.10 * S);
        femurRearSpine.rotation.x = femurAngleX;
        leg.femurHost.add(femurRearSpine);

        // Optional Articulated Jump-Jet Boosters on Rear-Outer Thighs
        if (hasJumpBoosters) {
            const boosterPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, leg.femurHost, [fx * 0.42 + sgn * 0.14 * S, fy * 0.42 + 0.04 * S, fz * 0.42 - 0.14 * S], {
                role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
            }));
            const boosterOff = makeOffsetGroup(boosterPivot, `thruster_${tag}_offset`, { rot: [-0.35, 0, 0] });
            const boosterPod = makeMesh(`booster_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.28 * S, 0.22 * S, 0.03 * S, 2, sm), 0.12), matTrim);
            boosterOff.add(boosterPod);
            const boosterBell = makeMesh(`booster_nozzle_${tag}`, nozzleGeo, matFrame);
            boosterBell.position.set(0, -0.10 * S, -0.08 * S);
            boosterBell.rotation.x = 0.65;
            boosterOff.add(boosterBell);
            const boosterCore = makeMesh(`booster_core_${tag}`, makeRoundedBox(0.06 * S, 0.06 * S, 0.04 * S, 0.012 * S, 1, 2.5), matGlow, false);
            boosterCore.position.set(0, -0.13 * S, -0.14 * S);
            boosterOff.add(boosterCore);
            addSocket(`thruster_fx_${sideIdx + 1}`, boosterOff, [0, -0.20 * S, -0.22 * S], [0.65, Math.PI, 0], { accepts: ['vfx_thruster'] });
        }

        // Reverse-Joint Hock (Knee Pivot) & Lower Digitigrade Tarsus/Shin (sweeps down & forward +Z)
        const [tx, ty, tz] = leg.footEndLocal;
        const tibiaAngleX = Math.atan2(-tz, -ty);

        const hockDrum = makeMesh(`hock_drum_${tag}`, hockDrumGeo, matFrame);
        leg.kneePivot.add(hockDrum);
        const hockOuterCap = makeMesh(`hock_outer_cap_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.22 * S, 0.24 * S, 0.028 * S, 2, sm), 0.12), matArmor);
        hockOuterCap.position.set(sgn * 0.10 * S, 0, -0.02 * S);
        leg.kneePivot.add(hockOuterCap);

        const hockSpur = markNamedPart(makeMesh(`hock_rear_spur_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * armorBulk, 0.18 * S, 0.26 * S, 0.028 * S, { segments: 2, smoothness: sm, taper: 0.72, taperAnchor: 'top' }), 0.12), matArmor));
        hockSpur.position.set(0, 0.04 * S, -0.16 * S);
        hockSpur.rotation.x = 0.38;
        leg.kneePivot.add(hockSpur);

        makeStrutBetween(`tibia_front_beam_${tag}`, [0, 0, 0.045 * S], [tx, ty, tz + 0.045 * S], [0.056 * S, 0.046 * S], matFrame, { parent: leg.kneePivot });
        makeStrutBetween(`tibia_rear_beam_${tag}`, [0, 0, -0.055 * S], [tx, ty, tz - 0.055 * S], [0.052 * S, 0.042 * S], matFrame, { parent: leg.kneePivot });

        const shinArmor = markNamedPart(makeMesh(`tibia_shin_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S * armorBulk, leg.tibiaLength * 0.72, 0.18 * S * armorBulk, 0.032 * S, { segments: 2, smoothness: sm, taper: 1.15, taperAnchor: 'bottom' }), 0.12), matArmor));
        shinArmor.position.set(tx * 0.48, ty * 0.48, tz * 0.48 + 0.09 * S);
        shinArmor.rotation.x = tibiaAngleX;
        leg.kneePivot.add(shinArmor);

        const calfGuard = makeMesh(`tibia_calf_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S * armorBulk, leg.tibiaLength * 0.56, 0.12 * S, 0.024 * S, 2, sm), 0.10), matTrim);
        calfGuard.position.set(tx * 0.52, ty * 0.52, tz * 0.52 - 0.08 * S);
        calfGuard.rotation.x = tibiaAngleX;
        leg.kneePivot.add(calfGuard);

        const shinBeacon = makeMesh(`tibia_beacon_${tag}`, makeRoundedBox(0.04 * S, 0.09 * S, 0.04 * S, 0.01 * S, 1, 2.5), matGlow, false);
        shinBeacon.position.set(tx * 0.28 + sgn * (0.10 * S * armorBulk), ty * 0.28, tz * 0.28 + 0.10 * S);
        shinBeacon.rotation.x = tibiaAngleX;
        leg.kneePivot.add(shinBeacon);

        // Telescoping Hydraulic Actuator #1: Femur -> Reverse-Knee Tibia
        buildTelescopingPiston(
            `hock_piston_${tag}`,
            leg.femurHost, [fx * 0.54, fy * 0.54 + 0.05 * S, fz * 0.54 + 0.14 * S],
            leg.kneePivot, [tx * 0.38, ty * 0.38, tz * 0.38 + 0.12 * S],
            [0.042 * S, 0.024 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        // Wide Dual-Toe + Rear Heel Stabilizer Foot on Ankle Pivot (sole flush at world y = 0)
        const footHost = leg.anklePivot || leg.kneePivot;
        const footBaseY = leg.anklePivot ? 0 : ty;
        const footBaseZ = leg.anklePivot ? 0 : tz;

        const ankleDrum = makeMesh(`ankle_ball_joint_${tag}`, ankleDrumGeo, matFrame);
        ankleDrum.position.set(0, footBaseY, footBaseZ);
        footHost.add(ankleDrum);

        const footChassis = markNamedPart(makeMesh(`foot_chassis_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.34 * S, 0.028 * S, 2, sm), 0.12), matTrim));
        footChassis.position.set(0, footBaseY - L.footH + L.soleH + 0.045 * S, footBaseZ + 0.02 * S);
        footHost.add(footChassis);

        const solePad = makeMesh(`foot_sole_pad_${tag}`, makeRoundedBox(0.32 * S, L.soleH, 0.44 * S, 0.016 * S, 1, 2.5), matRubber);
        solePad.position.set(0, footBaseY - L.footH + L.soleH * 0.5, footBaseZ + 0.02 * S);
        footHost.add(solePad);

        for (const [toeIdx, toeSgn] of [1, -1].entries()) {
            const toeTag = toeSgn > 0 ? 'outer' : 'inner';
            const toe = makeMesh(`foot_toe_${toeTag}_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.095 * S, 0.24 * S, 0.024 * S, { segments: 2, smoothness: sm, taper: 0.82, taperAnchor: 'bottom' }), 0.12), matArmor);
            toe.position.set(toeSgn * 0.115 * S, footBaseY - L.footH + 0.048 * S, footBaseZ + 0.24 * S);
            toe.rotation.y = toeSgn * 0.16;
            footHost.add(toe);
            void toeIdx;
        }

        const heelSpur = makeMesh(`foot_heel_spur_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.24 * S, 0.024 * S, 2, sm), 0.12), matArmor);
        heelSpur.position.set(0, footBaseY - L.footH + 0.048 * S, footBaseZ - 0.22 * S);
        footHost.add(heelSpur);

        // Telescoping Hydraulic Actuator #2: Rear Tibia -> Ankle Heel Bridge
        if (leg.anklePivot) {
            buildTelescopingPiston(
                `ankle_piston_${tag}`,
                leg.kneePivot, [tx * 0.62, ty * 0.62, tz * 0.62 - 0.10 * S],
                leg.anklePivot, [0, -0.02 * S, -0.18 * S],
                [0.032 * S, 0.018 * S],
                { cylinder: matFrame, rod: matChrome }
            );
        }
    }

    nozzleGeo.dispose();
    hockDrumGeo.dispose();
    ankleDrumGeo.dispose();

    // ---- 4. Analytical Colliders ----
    addAutoCollider(chassisPivot, { name: 'col_pelvis_hull', type: 'box', parentNode: chassisPivot, layer: 'vehicle' });
    if (legRefs.l) addAutoCollider(legRefs.l.kneePivot, { name: 'col_leg_l', type: 'box', parentNode: legRefs.l.kneePivot, layer: 'vehicle' });
    if (legRefs.r) addAutoCollider(legRefs.r.kneePivot, { name: 'col_leg_r', type: 'box', parentNode: legRefs.r.kneePivot, layer: 'vehicle' });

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
            stridePhaseCount: 2
        }
    });
}