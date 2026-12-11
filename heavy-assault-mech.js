// Asset: heavy_assault_mech | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16B_combat_walker_mech | Rig: biped_humanoid (Tiered lite_11 / standard_15)
// Dual-layer chamfered armor over dark metallic inner frame, cockpit hatch, pistons & thruster pack

export const meta = {
    id: 'heavy_assault_mech',
    name: 'Heavy Assault Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'biped_walker', 'openable_cockpit', 'articulated_pauldrons'],
    sceneTags: ['mech', 'heavy', 'mecha', 'biped', 'scifi', 'military', 'titan'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'olive_vanguard', options: ['olive_vanguard', 'titan_white', 'crimson_siege'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Standard', values: { colorway: 'olive_vanguard', accentColor: '', armorBulk: 1.0, hasMissilePods: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Striker', values: { colorway: 'olive_vanguard', accentColor: '', armorBulk: 0.85, hasMissilePods: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Crimson Juggernaut', values: { colorway: 'crimson_siege', accentColor: '', armorBulk: 1.2, hasMissilePods: true, openAmount: 0.0, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Deployment', values: { colorway: 'titan_white', accentColor: '#00E5FF', armorBulk: 1.05, hasMissilePods: true, openAmount: 0.8, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Heavy Brawler', values: { colorway: 'titan_white', accentColor: '#FF9E2C', armorBulk: 1.15, hasMissilePods: false, openAmount: 0.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['mecha_plasma_rifle', 'mecha_hangar_bay', 'golden_spider_mech', 'mecha_drop_pod'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferHeroMechVehicleRoleProfile,
        makeMat, makeMesh, makeGroup, makeOffsetGroup,
        mountPivotAtLocal, registerJoint, markNamedPart,
        buildHumanoidRigTrunk, makeSkinnedLimb, buildVinylMittenHand,
        buildTelescopingPiston, makeStrutBetween,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeHelmetShell, makeHelmetVisor, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['olive_vanguard', 'titan_white', 'crimson_siege'], 'olive_vanguard');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasMissilePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        olive_vanguard: { armor: '#556B45', trim: '#394536', frame: '#2D333C', chrome: '#C0CCD8', brass: '#D4A24C', glow: '#FF9E2C', unitCode: '07' },
        titan_white: { armor: '#DCE4EC', trim: '#465260', frame: '#2E343E', chrome: '#CFD9E4', brass: '#D4A24C', glow: '#00E5FF', unitCode: '01' },
        crimson_siege: { armor: '#B8333D', trim: '#3D272B', frame: '#252932', chrome: '#C8D2DC', brass: '#E0AE52', glow: '#FF3B6B', unitCode: '09' }
    };
    const pal = PALETTES[colorway] || PALETTES.olive_vanguard;
    const glowHex = resolveHex(accentColor, pal.glow);

    const B = armorBulk;
    const soleH = 0.16 * S;
    const lowerLegLen = 0.62 * S;
    const upperLegLen = 0.56 * S;
    const hipDropOffset = 0.02 * S;
    const hipY = soleH + lowerLegLen + upperLegLen + hipDropOffset;
    const torsoLocalY = 0.14 * S;
    const torsoH = 0.88 * S;
    const chestLocalY = 0.36 * S;
    const neckLocalY = torsoH + 0.02 * S;
    const headH = 0.72 * S;
    const chestHalfW = 0.44 * S * B;
    const chestHalfD = 0.34 * S * B;
    const shoulderX = chestHalfW + 0.22 * S;
    const shoulderY = torsoH - 0.14 * S;
    const upperArmLen = 0.48 * S;
    const lowerArmLen = 0.48 * S;
    const hipSpanX = 0.27 * S * (0.9 + 0.1 * B);

    const L = strictLayout({
        S, B, soleH, lowerLegLen, upperLegLen, hipDropOffset, hipY,
        torsoLocalY, torsoH, chestLocalY, neckLocalY, headH,
        chestHalfW, chestHalfD, shoulderX, shoulderY,
        upperArmLen, lowerArmLen, hipSpanX,
        pelvisW: 0.68 * S * B, pelvisH: 0.26 * S, pelvisD: 0.48 * S * B,
        packW: 0.64 * S * B, packH: 0.62 * S, packD: 0.30 * S,
        rKnee: 0.11 * S, rElbow: 0.095 * S, rThruster: 0.13 * S,
        hasMissilePods, openAmount
    });

    const smooth = roleProfile?.smoothness ?? 2.55;
    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.25, metalness: 0.26, hdrMetalness: 0.54,
        microKind: 'panel_lines', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.34, metalness: 0.36, hdrMetalness: 0.70,
        microKind: 'panel_lines'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.44, metalness: 0.54, hdrMetalness: 0.86
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matBrass = makeMat('mat_mech_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
    });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.46, depthWrite: false
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.6 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.6, nightUseAccent: true
    });

    const matDecalChest = makeCanvasDecal('decal_mech_chest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(28, 36, w - 56, 20);
        ctx.fillStyle = '#1E232A';
        for (let i = 0; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(44 + i * 58, 36);
            ctx.lineTo(72 + i * 58, 36);
            ctx.lineTo(54 + i * 58, 56);
            ctx.lineTo(26 + i * 58, 56);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2F6FA';
        ctx.font = 'bold 148px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.unitCode, w * 0.5, h * 0.48, w * 0.78);
        ctx.strokeStyle = '#F2F6FA';
        ctx.lineWidth = 8;
        ctx.strokeRect(48, h * 0.72, w - 96, 54);
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('HVY-VANGUARD', w * 0.5, h * 0.72 + 28, w - 120);
    }, { size: 512, roughness: 0.35, metalness: 0.12 });

    const matDecalPauldron = makeCanvasDecal('decal_mech_pauldron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F2F6FA';
        ctx.lineWidth = 18;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 48);
        ctx.lineTo(w - 56, h * 0.44);
        ctx.lineTo(w * 0.5, h - 52);
        ctx.lineTo(56, h * 0.44);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, 108);
        ctx.lineTo(w * 0.72, h * 0.44);
        ctx.lineTo(w * 0.5, h * 0.76);
        ctx.lineTo(w * 0.28, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#1E232A';
        ctx.font = 'bold 74px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('V7', w * 0.5, h * 0.45, w * 0.36);
    }, { size: 512, roughness: 0.32, metalness: 0.15 });

    const matHudScreen = makeCanvasDecal('decal_mech_hud', (ctx, w, h) => {
        ctx.fillStyle = '#091822';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, h * 0.26, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = 'bold 30px monospace';
        ctx.textAlign = 'left';
        ctx.fillText('SYS: ONLINE', 32, 56, w - 64);
        ctx.fillText('CORE: 98%', 32, h - 34, w - 64);
    }, {
        width: 256, height: 192, transparent: false, roughness: 0.14, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.2 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.olive_vanguard;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_brass) matByName.mat_mech_brass.color.set(p.brass);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.42);
            setNightEmissive(matByName.mat_mech_glow, g, 1.6);
        }
        if (matByName.decal_mech_hud) {
            setDayEmissive(matByName.decal_mech_hud, g, 0.45);
            setNightEmissive(matByName.decal_mech_hud, g, 1.2);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const { hipsPivot, torsoPivot, upperTorsoHost, headPivot } = trunk;

    // ---- Pelvis & Hip Armor ----
    const pelvisCore = makeMesh('pelvis_core', bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW, L.pelvisH, L.pelvisD, 0.04 * S, 2, smooth), 0.12), matFrame);
    pelvisCore.position.set(0, 0.02 * S, 0);
    hipsPivot.add(markNamedPart(pelvisCore));

    const codpiece = makeMesh('pelvis_codpiece', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S * B, 0.30 * S, 0.16 * S, 0.035 * S, 2, smooth, 1.15), 0.12), matArmor);
    codpiece.position.set(0, -0.02 * S, L.pelvisD * 0.5 + 0.04 * S);
    hipsPivot.add(codpiece);

    const rearSkirt = makeMesh('pelvis_rear_skirt', bakeConvexEdgeHighlight(makeRoundedBox(L.pelvisW * 0.82, 0.28 * S, 0.14 * S, 0.03 * S, 2, smooth), 0.12), matArmor);
    rearSkirt.position.set(0, -0.03 * S, -L.pelvisD * 0.5 - 0.03 * S);
    hipsPivot.add(rearSkirt);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const hipSkirt = makeMesh(`hip_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.28 * S, 0.36 * S * B, 0.025 * S, 2, smooth), 0.12), matTrim);
        hipSkirt.position.set(sgn * (L.pelvisW * 0.5 + 0.04 * S), -0.04 * S, 0);
        hipSkirt.rotation.z = sgn * 0.12;
        hipsPivot.add(hipSkirt);
    }

    // ---- Waist Core & Hydraulic Pistons ----
    const waistCore = makeMesh('waist_inner_column', makeRoundedBox(0.46 * S * B, 0.34 * S, 0.38 * S * B, 0.04 * S, 2, smooth), matFrame);
    waistCore.position.set(0, 0.17 * S, 0);
    torsoPivot.add(waistCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`waist_piston_${tag}`, [sgn * 0.25 * S * B, 0.02 * S, 0.12 * S], [sgn * 0.29 * S * B, 0.34 * S, 0.14 * S], [0.032 * S, 0.026 * S], matChrome, { parent: torsoPivot });
    }

    // ---- Upper Torso Armor & Recessed Cockpit Bay ----
    const chestMainY = trunk.toUpperTorsoY(L.torsoH * 0.58);
    const chestCore = makeMesh('torso_armor_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.chestHalfW * 2, 0.68 * S, L.chestHalfD * 2, 0.055 * S, 2, smooth, 1.12), 0.14), matArmor);
    chestCore.position.set(0, chestMainY, 0);
    upperTorsoHost.add(markNamedPart(chestCore));

    const collarGuard = makeMesh('torso_collar_guard', bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S * B, 0.14 * S, 0.44 * S * B, 0.03 * S, 2, smooth), 0.12), matTrim);
    collarGuard.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.02 * S), -0.02 * S);
    upperTorsoHost.add(collarGuard);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pecPlate = makeMesh(`chest_intake_${tag}`, makeRecessedPanel(0.20 * S * B, 0.22 * S, 0.12 * S, 0.026 * S, 0.05 * S, 0.01 * S), matTrim);
        pecPlate.position.set(sgn * (L.chestHalfW * 0.62), chestMainY + 0.12 * S, L.chestHalfD - 0.01 * S);
        upperTorsoHost.add(pecPlate);

        const liftHook = makeMesh(`shoulder_hoist_lug_${tag}`, makeRoundedBox(0.06 * S, 0.08 * S, 0.12 * S, 0.014 * S, 1, 2.5), matBrass);
        liftHook.position.set(sgn * (L.chestHalfW * 0.72), trunk.toUpperTorsoY(L.torsoH + 0.04 * S), 0.04 * S);
        upperTorsoHost.add(liftHook);
    }

    // Recessed Cockpit Interior (Seat + HUD strictly forward of seat)
    const cockpitBayY = chestMainY - 0.04 * S;
    const cockpitBayZ = L.chestHalfD + 0.02 * S;
    const cockpitBay = makeMesh('cockpit_recess_bay', makeRecessedPanel(0.42 * S * B, 0.44 * S, 0.18 * S, 0.032 * S, 0.14 * S, 0.012 * S), matFrame);
    cockpitBay.position.set(0, cockpitBayY, cockpitBayZ - 0.06 * S);
    upperTorsoHost.add(cockpitBay);

    const pilotSeat = makeMesh('cockpit_pilot_seat', makeRoundedBox(0.22 * S, 0.24 * S, 0.10 * S, 0.024 * S, 2, 2.4), matRubber);
    const seatZ = cockpitBayZ - 0.10 * S;
    pilotSeat.position.set(0, cockpitBayY - 0.06 * S, seatZ);
    upperTorsoHost.add(pilotSeat);

    const hudConsole = makeMesh('cockpit_hud_frame', makeRoundedBox(0.24 * S, 0.14 * S, 0.03 * S, 0.008 * S, 1, 2.5), matTrim, false);
    const hudZ = seatZ + 0.11 * S;
    hudConsole.position.set(0, cockpitBayY + 0.06 * S, hudZ);
    upperTorsoHost.add(hudConsole);
    mountSurfaceDecal('cockpit_hud_screen', hudConsole, matHudScreen, [0.20 * S, 0.11 * S], { face: '-z', surfaceOffset: 0.004, clampToHost: true });

    // Articulated Cockpit Hatch (Zeroed pivot + offset sink for openAmount)
    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', upperTorsoHost, [0, cockpitBayY - 0.22 * S, cockpitBayZ + 0.02 * S], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 68] }, defaultOpenRatio: 0
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', { rot: [openAmount * (60 * Math.PI / 180), 0, 0] });
    const hatchPanel = makeMesh('cockpit_hatch_door', bakeConvexEdgeHighlight(makeRoundedBox(0.44 * S * B, 0.46 * S, 0.09 * S, 0.028 * S, 2, smooth), 0.14), matArmor);
    hatchPanel.position.set(0, 0.23 * S, 0.035 * S);
    cockpitOffset.add(hatchPanel);

    const hatchSlit = makeMesh('cockpit_view_slit', makeRoundedBox(0.26 * S * B, 0.065 * S, 0.03 * S, 0.01 * S, 1, 2.4), matGlass, false);
    hatchSlit.position.set(0, 0.36 * S, 0.075 * S);
    cockpitOffset.add(hatchSlit);

    for (const sgn of [-1, 1]) {
        const handle = makeMesh(`cockpit_grab_bar_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.024 * S, 0.12 * S, 0.036 * S, 0.006 * S, 1, 2.4), matBrass);
        handle.position.set(sgn * (0.18 * S * B), 0.24 * S, 0.082 * S);
        cockpitOffset.add(handle);
    }
    mountSurfaceDecal('chest_unit_stencil', hatchPanel, matDecalChest, [0.28 * S * B, 0.28 * S], { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.04 * S] });

    // ---- Backpack Reactor & Articulated Thrusters ----
    const packZ = -L.chestHalfD - L.packD * 0.46;
    const packY = chestMainY + 0.04 * S;
    const reactorPack = makeMesh('backpack_reactor_hull', bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.045 * S, 2, smooth), 0.12), matTrim);
    reactorPack.position.set(0, packY, packZ);
    upperTorsoHost.add(markNamedPart(reactorPack));

    const reactorVent = makeMesh('backpack_radiator_bay', makeRecessedPanel(L.packW * 0.68, 0.22 * S, 0.08 * S, 0.024 * S, 0.045 * S, 0.008 * S), matFrame);
    reactorVent.rotation.y = Math.PI;
    reactorVent.position.set(0, packY + 0.12 * S, packZ - L.packD * 0.5 - 0.01 * S);
    upperTorsoHost.add(reactorVent);

    const coreRingGeo = makeLatheProfile([[0, 0], [0.11 * S, 0], [0.11 * S, 0.05 * S], [0.075 * S, 0.065 * S], [0, 0.065 * S]], 14);
    coreRingGeo.rotateX(-Math.PI * 0.5);
    const reactorCore = makeMesh('backpack_core_glow', coreRingGeo, matGlow, false);
    reactorCore.position.set(0, packY - 0.08 * S, packZ - L.packD * 0.5 - 0.01 * S);
    upperTorsoHost.add(reactorCore);
    coreRingGeo.dispose();

    const bellGeo = makeLatheProfile([
        [0, 0.02 * S], [0.065 * S, 0.02 * S], [0.085 * S, -0.05 * S],
        [L.rThruster, -0.22 * S], [L.rThruster * 0.82, -0.22 * S], [0.05 * S, -0.06 * S], [0, -0.06 * S]
    ], 14);
    const thrusterPivots = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const exhaust = makeMesh(`backpack_exhaust_stack_${tag}`, makeRoundedBox(0.09 * S, 0.24 * S, 0.09 * S, 0.02 * S, 2, 2.5), matFrame);
        exhaust.position.set(sgn * (L.packW * 0.34), packY + L.packH * 0.5 + 0.08 * S, packZ + 0.02 * S);
        exhaust.rotation.x = -0.18;
        upperTorsoHost.add(exhaust);

        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, upperTorsoHost, [sgn * (L.packW * 0.30), packY - L.packH * 0.44, packZ - 0.04 * S], {
            role: 'thruster_nozzle', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] }
        }));
        const tOffset = makeOffsetGroup(tPivot, `thruster_${tag}_offset`, { rot: [-0.26, 0, 0] });
        tOffset.add(makeMesh(`thruster_bell_${tag}`, bellGeo, matFrame));
        const tGlow = makeMesh(`thruster_core_${tag}`, makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.03 * S, 2, 2.4), matGlow, false);
        tGlow.position.set(0, -0.14 * S, 0);
        tOffset.add(tGlow);
        thrusterPivots[tag] = tPivot;
    }
    bellGeo.dispose();

    // ---- Head, Neck Column & Conformed Combat Helmet + Visor ----
    const neckGeo = makeLatheProfile([[0, 0], [0.13 * S, 0], [0.115 * S, 0.18 * S], [0, 0.18 * S]], 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matFrame);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.05 * S), 0);
    upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const innerHead = makeMesh('head_inner_cranium', makeRoundedBox(L.headH * 0.72, L.headH * 0.74, L.headH * 0.74, L.headH * 0.28, 2, 2.3), matFrame);
    innerHead.position.set(0, headCenterY, 0);
    headPivot.add(innerHead);

    const helmCfg = {
        style: 'combat_helm',
        expand: 1.07, crownExpand: 1.09, sideExpand: 1.08, backExpand: 1.06,
        wallThick: 0.046 * S, faceOpenHalfWDeg: 54, faceTopElevDeg: 26, faceBotElevDeg: -16,
        chinGuard: false, browPeak: 0.038 * S, browOverhang: 0.028 * S
    };
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
    const helmMesh = makeMesh('head_armor_helmet', helmGeo, matArmor);
    helmMesh.position.set(0, headCenterY, 0);
    headPivot.add(markNamedPart(helmMesh));

    const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' });
    const visorMesh = makeMesh('head_tactical_visor', visorGeo, matGlow, false);
    visorMesh.position.set(0, headCenterY, 0);
    headPivot.add(markNamedPart(visorMesh));

    const chinPlate = makeMesh('head_chin_guard', bakeConvexEdgeHighlight(makeRoundedBox(L.headH * 0.42, L.headH * 0.22, L.headH * 0.24, 0.024 * S, 2, smooth), 0.12), matTrim);
    chinPlate.position.set(0, headCenterY - L.headH * 0.28, L.headH * 0.34);
    headPivot.add(chinPlate);

    const crownCrest = makeMesh('head_sensor_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, 0.38 * S, 0.022 * S, 2, smooth), 0.12), matTrim);
    crownCrest.position.set(0, headCenterY + L.headH * 0.50, 0.02 * S);
    headPivot.add(crownCrest);

    const crestOptic = makeMesh('head_crest_optic', makeRoundedBox(0.06 * S, 0.06 * S, 0.05 * S, 0.01 * S, 1, 2.4), matGlow, false);
    crestOptic.position.set(0, headCenterY + L.headH * 0.51, 0.20 * S);
    headPivot.add(crestOptic);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earPod = makeMesh(`head_ear_pod_${tag}`, makeRoundedBox(0.08 * S, 0.18 * S, 0.20 * S, 0.022 * S, 2, 2.5), matFrame);
        earPod.position.set(sgn * (L.headH * 0.46), headCenterY - 0.02 * S, -0.02 * S);
        headPivot.add(earPod);
    }

    // ---- Articulated Pauldrons, Hero Asymmetry & Optional Missile Pods ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, upperTorsoHost, [
            sgn * (L.chestHalfW + 0.08 * S),
            trunk.toUpperTorsoY(L.shoulderY + 0.12 * S),
            0
        ], {
            role: 'pauldron_guard', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] }
        }));
        const pArmor = makeMesh(`pauldron_main_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * B, 0.34 * S, 0.46 * S * B, 0.045 * S, 2, smooth), 0.14), matArmor);
        pArmor.position.set(sgn * (0.16 * S * B), 0.02 * S, 0);
        pArmor.rotation.z = -sgn * 0.14;
        pPivot.add(pArmor);

        const pTrim = makeMesh(`pauldron_lip_${tag}`, makeRoundedBox(0.34 * S * B, 0.07 * S, 0.48 * S * B, 0.018 * S, 2, 2.5), matTrim);
        pTrim.position.set(sgn * (0.17 * S * B), -0.13 * S, 0);
        pTrim.rotation.z = -sgn * 0.14;
        pPivot.add(pTrim);

        if (sgn > 0) {
            const eraBlock = makeMesh('pauldron_l_era_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.24 * S, 0.34 * S * B, 0.02 * S, 2, smooth), 0.12), matTrim);
            eraBlock.position.set(0.32 * S * B, 0.01 * S, 0);
            pPivot.add(eraBlock);
            mountSurfaceDecal('pauldron_l_emblem', eraBlock, matDecalPauldron, [0.22 * S, 0.22 * S], { face: '+x', surfaceOffset: 0.0045 });
        } else {
            const commsBase = makeMesh('pauldron_r_comms_base', makeRoundedBox(0.10 * S, 0.08 * S, 0.12 * S, 0.018 * S, 1, 2.5), matFrame);
            commsBase.position.set(-0.20 * S * B, 0.20 * S, -0.10 * S);
            const commsMast = makeMesh('pauldron_r_comms_mast', makeRoundedBox(0.026 * S, 0.48 * S, 0.026 * S, 0.006 * S, 1, 2.5), matChrome);
            commsMast.position.set(-0.20 * S * B, 0.44 * S, -0.10 * S);
            pPivot.add(commsBase, commsMast);
        }

        if (L.hasMissilePods) {
            const podBase = makeMesh(`missile_pod_housing_${tag}`, makeRecessedPanel(0.24 * S, 0.24 * S, 0.34 * S, 0.028 * S, 0.08 * S, 0.01 * S), matTrim);
            const podX = sgn * (L.chestHalfW + 0.14 * S * B);
            const podY = trunk.toUpperTorsoY(L.torsoH + 0.12 * S);
            const podZ = -0.14 * S;
            podBase.position.set(podX, podY, podZ);
            upperTorsoHost.add(podBase);

            for (const row of [-0.045 * S, 0.045 * S]) {
                for (const col of [-0.045 * S, 0.045 * S]) {
                    const warhead = makeMesh(`missile_tip_${tag}_${row > 0 ? 't' : 'b'}_${col > 0 ? 'l' : 'r'}`, makeRoundedBox(0.055 * S, 0.055 * S, 0.06 * S, 0.02 * S, 1, 2.3), matBrass);
                    warhead.position.set(podX + col, podY + row, podZ + 0.12 * S);
                    upperTorsoHost.add(warhead);
                }
            }

            const podLidPivot = mountPivotAtLocal(`pod_lid_${tag}_pivot`, upperTorsoHost, [podX, podY + 0.12 * S, podZ + 0.16 * S], {
                role: 'missile_pod_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
            });
            const podLidOffset = makeOffsetGroup(podLidPivot, `pod_lid_${tag}_offset`, { rot: [-0.35 - openAmount * 0.75, 0, 0] });
            const lidPlate = makeMesh(`missile_pod_lid_${tag}`, makeRoundedBox(0.24 * S, 0.24 * S, 0.03 * S, 0.008 * S, 1, 2.5), matArmor);
            lidPlate.position.set(0, -0.12 * S, 0.015 * S);
            podLidOffset.add(lidPlate);
        }
    }

    // ---- Articulated Arms (Hybrid Skinned + Armored Gauntlets + Right Autocannon) ----
    const armSpecs = {};
    const mittens = {};
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const arm = makeSkinnedLimb(`arm_${tag}_frame`, matFrame, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.11 * S, rJoint: L.rElbow, rEnd: 0.095 * S,
            radialSeg: 10, rings: 12,
            origin: [sgn * L.shoulderX, trunk.toUpperTorsoY(L.shoulderY), 0],
            restAngleZDeg: sgn * 16, lowerBendXDeg: -14,
            upperBoneName: `arm_${tag}_pivot`, lowerBoneName: `forearm_${tag}_pivot`,
            parent: upperTorsoHost
        });
        registerJoint(arm.upperBone, { ...arm.jointSpecs.upper, limitsDeg: { x: [-120, 45], y: [-45, 45], z: sgn > 0 ? [-10, 75] : [-75, 10] } });
        registerJoint(arm.lowerBone, { ...arm.jointSpecs.lower, limitsDeg: { x: [-110, 14] } });
        armSpecs[tag] = arm;

        const bicepArmor = makeMesh(`bicep_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * B, L.upperArmLen * 0.72, 0.26 * S * B, 0.035 * S, 2, smooth), 0.12), matArmor);
        bicepArmor.position.set(0, -L.upperArmLen * 0.48, 0);
        arm.upperAttachFrame.add(bicepArmor);

        const elbowDrum = makeMesh(`elbow_drum_${tag}`, makeRoundedBox(0.22 * S, 0.16 * S, 0.20 * S, 0.045 * S, 2, 2.4), matFrame);
        elbowDrum.position.set(0, -L.upperArmLen, 0);
        arm.upperAttachFrame.add(elbowDrum);

        const gauntlet = makeMesh(`forearm_gauntlet_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S * B, L.lowerArmLen * 0.76, 0.28 * S * B, 0.04 * S, 2, smooth, 1.08), 0.14), matArmor);
        gauntlet.position.set(0, -L.lowerArmLen * 0.50, 0.01 * S);
        arm.lowerAttachFrame.add(gauntlet);

        if (sgn < 0) {
            const gunHousing = makeMesh('forearm_r_autocannon_body', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.16 * S, 0.025 * S, 2, smooth), 0.12), matTrim);
            gunHousing.position.set(-0.17 * S * B, -L.lowerArmLen * 0.56, 0.04 * S);
            arm.lowerAttachFrame.add(gunHousing);
            const barrelGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.30 * S], [0.028 * S, 0.32 * S], [0, 0.32 * S]], 10);
            barrelGeo.rotateX(Math.PI);
            for (const bx of [-0.032 * S, 0.032 * S]) {
                const barrel = makeMesh(`forearm_r_barrel_${bx > 0 ? 'a' : 'b'}`, barrelGeo, matChrome);
                barrel.position.set(-0.17 * S * B + bx, -L.lowerArmLen * 0.88, 0.04 * S);
                arm.lowerAttachFrame.add(barrel);
            }
            barrelGeo.dispose();
        } else {
            const buckler = makeMesh('forearm_l_riot_shield', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.44 * S, 0.34 * S * B, 0.024 * S, 2, smooth), 0.14), matTrim);
            buckler.position.set(0.16 * S * B, -L.lowerArmLen * 0.52, 0.02 * S);
            arm.lowerAttachFrame.add(buckler);
        }

        const handPivot = trunk.attachHandPivot(tag, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(tag, handPivot ?? arm.lowerAttachFrame, matFrame, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S * 1.12, isWristPivot: Boolean(handPivot)
        });
        mittens[tag] = mitten;
    }

    // ---- Articulated Legs (Hybrid Skinned + Heavy Greaves + Telescoping Pistons + Dual-Toe Feet) ----
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const leg = makeSkinnedLimb(`leg_${tag}_frame`, matFrame, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.14 * S, rJoint: L.rKnee, rEnd: 0.12 * S,
            radialSeg: 10, rings: 12,
            origin: [sgn * L.hipSpanX, -L.hipDropOffset, 0],
            restAngleZDeg: 0, lowerBendXDeg: 0,
            upperBoneName: `leg_${tag}_pivot`, lowerBoneName: `shin_${tag}_pivot`,
            isLeg: true, parent: hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-30, 26], y: [-15, 15], z: sgn > 0 ? [-8, 20] : [-20, 8] } });
        registerJoint(leg.lowerBone, { ...leg.jointSpecs.lower, limitsDeg: { x: [0, 105] } });

        const thighArmor = makeMesh(`thigh_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * B, L.upperLegLen * 0.78, 0.34 * S * B, 0.045 * S, 2, smooth, 1.08), 0.14), matArmor);
        thighArmor.position.set(0, -L.upperLegLen * 0.48, 0.01 * S);
        leg.upperAttachFrame.add(thighArmor);

        const kneeDrum = makeMesh(`knee_drum_${tag}`, makeRoundedBox(0.28 * S, 0.18 * S, 0.24 * S, 0.05 * S, 2, 2.4), matFrame);
        kneeDrum.position.set(0, -L.upperLegLen, 0);
        leg.upperAttachFrame.add(kneeDrum);

        const kneeGuard = makeMesh(`knee_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * B, 0.24 * S, 0.14 * S, 0.032 * S, 2, smooth), 0.14), matTrim);
        kneeGuard.position.set(0, -0.02 * S, 0.18 * S * B);
        leg.lowerAttachFrame.add(kneeGuard);

        const shinGreave = makeMesh(`shin_greave_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S * B, L.lowerLegLen * 0.76, 0.38 * S * B, 0.048 * S, 2, smooth, 0.90), 0.14), matArmor);
        shinGreave.position.set(0, -L.lowerLegLen * 0.50, 0.02 * S);
        leg.lowerAttachFrame.add(shinGreave);

        // Coupled hydraulic knee actuator (auto-baked into Walk clip)
        buildTelescopingPiston(
            `knee_piston_${tag}`,
            leg.upperAttachFrame, [0, -L.upperLegLen * 0.52, -0.17 * S * B],
            leg.lowerAttachFrame, [0, -L.lowerLegLen * 0.42, -0.18 * S * B],
            [0.036 * S, 0.022 * S],
            { cylinder: matFrame, rod: matChrome }
        );

        const footPivot = trunk.attachFootPivot(tag, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footAnchorY = footPivot ? 0 : leg.endInAttachFrame[1];

        const footGroup = makeGroup(`foot_assembly_${tag}`);
        footGroup.position.set(0, footAnchorY, 0);
        footHost.add(footGroup);

        const ankleBlock = makeMesh(`ankle_block_${tag}`, makeRoundedBox(0.28 * S, 0.12 * S, 0.30 * S, 0.03 * S, 2, 2.4), matFrame);
        ankleBlock.position.set(0, -0.05 * S, 0.02 * S);
        footGroup.add(ankleBlock);

        const solePad = makeMesh(`foot_sole_${tag}`, makeRoundedBox(0.36 * S * B, 0.07 * S, 0.48 * S, 0.022 * S, 2, 2.4), matRubber);
        solePad.position.set(0, -L.soleH + 0.035 * S, 0.05 * S);
        footGroup.add(solePad);

        for (const tSgn of [-1, 1]) {
            const toe = makeMesh(`foot_toe_${tag}_${tSgn > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S * B, 0.11 * S, 0.22 * S, 0.026 * S, 2, smooth), 0.12), matArmor);
            toe.position.set(tSgn * (0.10 * S * B), -L.soleH + 0.095 * S, 0.22 * S);
            footGroup.add(toe);
        }
        const heelSpur = makeMesh(`foot_heel_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * B, 0.10 * S, 0.18 * S, 0.024 * S, 2, smooth), 0.12), matTrim);
        heelSpur.position.set(0, -L.soleH + 0.085 * S, -0.17 * S);
        footGroup.add(heelSpur);
    }

    // ---- Sockets & Analytical Colliders ----
    if (mittens.r) {
        addSocket('hand_r', mittens.r.host, mittens.r.gripLocalPos, armSpecs.r.handSocketForwardRot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI / 2, 0, 0] }
        });
    }
    if (mittens.l) {
        addSocket('hand_l', mittens.l.host, mittens.l.gripLocalPos, armSpecs.l.handSocketForwardRot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI / 2, 0, 0] }
        });
    }
    addSocket('head_top', headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.48, headRz: L.headH * 0.48, hairCrownExpand: 1.0 }
    });
    addSocket('back_mount', upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.56), packZ - L.packD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: L.B, pauldronsTier: 3, shoulderHalfW: L.shoulderX, chestDepth: L.chestHalfD * 2 }
    });
    addSocket('shoulder_mount_r', upperTorsoHost, [-L.chestHalfW - 0.14 * S * B, trunk.toUpperTorsoY(L.torsoH + 0.08 * S), 0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx_l', thrusterPivots.l, [0, -0.24 * S, -0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    addSocket('thruster_fx_r', thrusterPivots.r, [0, -0.24 * S, -0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });

    addAutoCollider(animGroup, { name: 'col_mech_body', type: 'capsule', layer: 'character' });
    addAutoCollider(upperTorsoHost, { name: 'col_mech_torso', type: 'box', parentNode: upperTorsoHost, layer: 'character' });
    addAutoCollider(headPivot, { name: 'col_mech_head', type: 'sphere', parentNode: headPivot, layer: 'character' });

    const totalLegLen = L.upperLegLen + L.lowerLegLen + L.soleH;
    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype,
        rigClass: meta.rigClass, pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
        rigMetrics: ({ alignShiftY }) => ({
            legLength: Number(totalLegLen.toFixed(4)),
            hipHeight: Number((L.hipY + alignShiftY).toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        })
    });
}