// Asset: assault_mech | Pack: mecha_kaiju | OpenPoly3D V1.0 Recipe
// Bipedal Assault Mech (16B_combat_walker_mech · biped_humanoid · dual-layer armor/frame PBR)

export const meta = {
    id: 'assault_mech',
    name: 'Assault Mech',
    pack: 'mecha_kaiju',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16B_combat_walker_mech',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['combat_mech', 'articulated_biped', 'cockpit_hatch', 'shoulder_ordnance', 'thruster_pack'],
    sceneTags: ['mech', 'assault', 'mecha', 'biped', 'scifi', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'vanguard_cobalt', options: ['vanguard_cobalt', 'crimson_ace', 'tactical_olive', 'arctic_titan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        armorBulk: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        hasMissilePods: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0, min: 0, max: 1, step: 0.1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Vanguard Assault', values: { colorway: 'vanguard_cobalt', accentColor: '', armorBulk: 1.0, hasMissilePods: true, openAmount: 0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Striker', values: { colorway: 'tactical_olive', accentColor: '', armorBulk: 0.85, hasMissilePods: false, openAmount: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Siege Juggernaut', values: { colorway: 'crimson_ace', accentColor: '', armorBulk: 1.2, hasMissilePods: true, openAmount: 0, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Hangar Open', values: { colorway: 'arctic_titan', accentColor: '#00E5FF', armorBulk: 1.05, hasMissilePods: true, openAmount: 0.7, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Close-Quarters Ace', values: { colorway: 'crimson_ace', accentColor: '#FF9E2C', armorBulk: 1.15, hasMissilePods: false, openAmount: 0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['heavy_plasma_rifle', 'mech_maintenance_bay', 'recon_spider_mech', 'scifi_energy_cell'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        buildHumanoidRigTrunk, makeSkinnedLimb, buildVinylMittenHand,
        makeHelmetShell, makeHelmetVisor, makeRoundedBox, makeRecessedPanel,
        makeLatheProfile, makeStrutBetween, buildTelescopingPiston,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        inferHeroMechVehicleRoleProfile, registerStyleUpdater, registerJoint,
        markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['vanguard_cobalt', 'crimson_ace', 'tactical_olive', 'arctic_titan'], 'vanguard_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const armorBulk = clamp(options.armorBulk, 0.85, 1.2, 1.0);
    const hasMissilePods = options.hasMissilePods !== undefined ? Boolean(options.hasMissilePods) : true;
    const openAmount = clamp(options.openAmount, 0, 1, 0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, armorBulk, hasMissilePods, openAmount, nightMode, scale: S });

    const roleProfile = inferHeroMechVehicleRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        subArchetype: '16B_combat_walker_mech', rigClass: meta.rigClass,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        vanguard_cobalt: { armor: '#2F62B6', trim: '#DCE4EE', frame: '#343B46', chrome: '#C4D0DC', glow: '#00E5FF', stripe: '#F4B43A' },
        crimson_ace: { armor: '#B8333D', trim: '#E5DFD5', frame: '#292D36', chrome: '#D4A24C', glow: '#FF9E2C', stripe: '#FFF6E5' },
        tactical_olive: { armor: '#556B45', trim: '#C6BE9F', frame: '#2E343E', chrome: '#B8C4D0', glow: '#FF9E2C', stripe: '#D4A24C' },
        arctic_titan: { armor: '#DFE7F0', trim: '#5A7394', frame: '#363E4A', chrome: '#CAD6E2', glow: '#00E5FF', stripe: '#E05246' }
    };
    const pal = PALETTES[colorway] || PALETTES.vanguard_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const soleH = 0.15 * S;
    const lowerLegLen = 0.68 * S;
    const upperLegLen = 0.70 * S;
    const hipY = soleH + lowerLegLen + upperLegLen + 0.02 * S;
    const torsoH = 0.88 * S;
    const headH = 0.76 * S;
    const bulkW = 0.88 + 0.14 * armorBulk;

    const L = strictLayout({
        S,
        armorBulk,
        bulkW,
        soleH,
        upperLegLen,
        lowerLegLen,
        legLength: upperLegLen + lowerLegLen + soleH,
        hipY,
        hipHalfW: 0.30 * S * (0.94 + 0.06 * armorBulk),
        torsoLocalY: 0.14 * S,
        chestLocalY: 0.40 * S,
        torsoH,
        torsoW: 0.94 * S * bulkW,
        torsoD: 0.72 * S * (0.92 + 0.08 * armorBulk),
        neckLocalY: torsoH + 0.02 * S,
        headH,
        shoulderLocalY: torsoH - 0.14 * S,
        shoulderHalfW: 0.56 * S * bulkW,
        upperArmLen: 0.56 * S,
        lowerArmLen: 0.54 * S,
        rLimbUpper: 0.115 * S * (0.92 + 0.08 * armorBulk),
        rLimbJoint: 0.105 * S * (0.92 + 0.08 * armorBulk),
        rLimbEnd: 0.095 * S,
        rLegUpper: 0.145 * S * (0.92 + 0.08 * armorBulk),
        rLegJoint: 0.130 * S * (0.92 + 0.08 * armorBulk),
        rLegEnd: 0.112 * S
    });

    const smoothVal = roleProfile.smoothness || 2.55;
    const bevSeg = roleProfile.bevelSegments || 2;

    const matArmor = makeMat('mat_mech_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.24, metalness: 0.28, hdrMetalness: 0.45,
        microKind: 'panel_lines', aoMode: 'cool', weathering: 'subtle'
    });
    const matTrim = makeMat('mat_mech_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.30, metalness: 0.20,
        microKind: 'panel_lines', aoMode: 'cool', weathering: 'subtle'
    });
    const matFrame = makeMat('mat_mech_frame', 'metal_hardware', {
        color: pal.frame, roughness: 0.46, metalness: 0.54, hdrMetalness: 0.86,
        microKind: 'metal', aoMode: 'cool'
    });
    const matChrome = makeMat('mat_mech_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
    });
    const matRubber = makeMat('mat_mech_rubber', 'secondary_trim', {
        color: '#252932', roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matWarhead = makeMat('mat_mech_warhead', 'cloth_accent', {
        color: '#C93B4B', roughness: 0.36, metalness: 0.12
    });
    const matGlass = makeMat('mat_mech_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
        transparent: true, opacity: 0.52, depthWrite: false
    });
    const matGlow = makeMat('mat_mech_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matDecalChest = makeCanvasDecal('mat_mech_decal_chest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.stripe;
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.84, h * 0.08);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('AM-07', w * 0.5, h * 0.54, w * 0.84);
        ctx.fillStyle = pal.stripe;
        for (let i = 0; i < 6; i++) {
            ctx.fillRect(w * (0.10 + i * 0.14), h * 0.78, w * 0.09, h * 0.09);
        }
    }, { width: 512, height: 256, roughness: 0.34, metalness: 0.10 });

    const matDecalPauldron = makeCanvasDecal('mat_mech_decal_pauldron', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.stripe;
        ctx.lineWidth = Math.round(w * 0.04);
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.62);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.86, h * 0.62);
        ctx.stroke();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(h * 0.20)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VANGUARD', w * 0.5, h * 0.80, w * 0.80);
    }, { width: 512, height: 512, roughness: 0.34, metalness: 0.10 });

    const matHud = makeCanvasDecal('mat_mech_hud', (ctx, w, h) => {
        ctx.fillStyle = '#0B1622';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 5;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.beginPath();
        ctx.arc(w * 0.34, h * 0.52, h * 0.28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.20, h * 0.52);
        ctx.lineTo(w * 0.48, h * 0.52);
        ctx.moveTo(w * 0.34, h * 0.24);
        ctx.lineTo(w * 0.34, h * 0.80);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.font = `bold ${Math.round(h * 0.13)}px monospace`;
        ctx.textAlign = 'left';
        ctx.fillText('SYS: ONLINE', w * 0.58, h * 0.36, w * 0.36);
        ctx.fillText('REACTOR 98%', w * 0.58, h * 0.56, w * 0.36);
        ctx.fillText('LOCK: READY', w * 0.58, h * 0.76, w * 0.36);
    }, {
        width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.vanguard_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_mech_armor) matByName.mat_mech_armor.color.set(p.armor);
        if (matByName.mat_mech_trim) matByName.mat_mech_trim.color.set(p.trim);
        if (matByName.mat_mech_frame) matByName.mat_mech_frame.color.set(p.frame);
        if (matByName.mat_mech_chrome) matByName.mat_mech_chrome.color.set(p.chrome);
        if (matByName.mat_mech_glow) {
            matByName.mat_mech_glow.color.set(g);
            setDayEmissive(matByName.mat_mech_glow, g, 0.42);
            setNightEmissive(matByName.mat_mech_glow, g, 1.65);
        }
        if (matByName.mat_mech_hud) {
            setDayEmissive(matByName.mat_mech_hud, g, 0.45);
            setNightEmissive(matByName.mat_mech_hud, g, 1.25);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const hipsPivot = trunk.hipsPivot;
    const torsoPivot = trunk.torsoPivot;
    const upperHost = trunk.upperTorsoHost;
    const headPivot = trunk.headPivot;

    // ---- Pelvis & Waist Skirt Armor ----
    const pelvisCore = markNamedPart(makeMesh('pelvis_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.70, 0.24 * S, L.torsoD * 0.68, 0.035 * S, bevSeg, smoothVal)), matFrame));
    pelvisCore.position.set(0, 0.02 * S, 0);
    hipsPivot.add(pelvisCore);

    const codpiece = makeMesh('pelvis_codpiece', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.30 * S, 0.26 * S, 0.035 * S, bevSeg, smoothVal, 0.82)), matArmor);
    codpiece.position.set(0, -0.02 * S, L.torsoD * 0.32);
    hipsPivot.add(codpiece);

    const waistBelt = makeMesh('waist_armor_belt', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.78, 0.14 * S, L.torsoD * 0.76, 0.025 * S, bevSeg, smoothVal)), matTrim);
    waistBelt.position.set(0, 0.10 * S, 0);
    hipsPivot.add(waistBelt);

    const rearSkirt = makeMesh('pelvis_rear_skirt', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.62, 0.26 * S, 0.14 * S, 0.03 * S, bevSeg, smoothVal)), matArmor);
    rearSkirt.position.set(0, -0.03 * S, -L.torsoD * 0.36);
    rearSkirt.rotation.x = 0.18;
    hipsPivot.add(rearSkirt);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const frontSkirt = makeMesh(`front_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.26 * S, 0.09 * S, 0.024 * S, bevSeg, smoothVal)), matTrim);
        frontSkirt.position.set(sgn * 0.25 * S, -0.04 * S, L.torsoD * 0.36);
        frontSkirt.rotation.x = -0.16;
        frontSkirt.rotation.y = sgn * 0.12;
        hipsPivot.add(frontSkirt);

        const sideSkirt = makeMesh(`side_skirt_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.30 * S, 0.34 * S, 0.026 * S, bevSeg, smoothVal)), matArmor);
        sideSkirt.position.set(sgn * (L.hipHalfW + 0.15 * S), -0.04 * S, 0);
        sideSkirt.rotation.z = -sgn * 0.15;
        hipsPivot.add(sideSkirt);
    }

    // ---- Lower Abdomen & Upper Chest Core ----
    const abCore = makeMesh('abdomen_inner_frame', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.56, 0.36 * S, L.torsoD * 0.58, 0.03 * S, bevSeg, smoothVal)), matFrame);
    abCore.position.set(0, 0.20 * S, 0);
    torsoPivot.add(abCore);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        makeStrutBetween(`waist_piston_${tag}`, [sgn * 0.22 * S, 0.06 * S, 0.18 * S], [sgn * 0.26 * S, 0.36 * S, 0.14 * S], [0.032 * S, 0.026 * S], matChrome, { parent: torsoPivot });
    }

    const chestCenterY = trunk.toUpperTorsoY(L.torsoH * 0.64);
    const chestMain = markNamedPart(makeMesh('chest_cuirass', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, 0.54 * S, L.torsoD, 0.048 * S, bevSeg, smoothVal, 1.08)), matArmor));
    chestMain.position.set(0, chestCenterY, 0);
    upperHost.add(chestMain);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pecPlate = makeMesh(`chest_intake_${tag}`, makeRecessedPanel(0.24 * S, 0.18 * S, 0.12 * S, 0.025 * S, 0.05 * S, 0.01 * S), matTrim);
        pecPlate.position.set(sgn * (L.torsoW * 0.30), chestCenterY + 0.06 * S, L.torsoD * 0.49);
        upperHost.add(pecPlate);

        const collarGuard = makeMesh(`collar_guard_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.34 * S, 0.025 * S, bevSeg, smoothVal)), matTrim);
        collarGuard.position.set(sgn * 0.28 * S, trunk.toUpperTorsoY(L.torsoH + 0.03 * S), 0.02 * S);
        collarGuard.rotation.z = sgn * 0.18;
        upperHost.add(collarGuard);
    }

    // ---- Recessed Cockpit Bay + Articulated Chest Hatch ----
    const bayY = chestCenterY - 0.03 * S;
    const cockpitBay = markNamedPart(makeMesh('cockpit_bay', makeRecessedPanel(0.40 * S, 0.36 * S, 0.26 * S, 0.032 * S, 0.18 * S, 0.012 * S), matFrame));
    cockpitBay.position.set(0, bayY, L.torsoD * 0.42);
    upperHost.add(cockpitBay);

    const pilotSeat = makeMesh('cockpit_pilot_seat', makeRoundedBox(0.22 * S, 0.22 * S, 0.12 * S, 0.02 * S, 2, 2.4), matRubber);
    pilotSeat.position.set(0, bayY - 0.03 * S, L.torsoD * 0.34);
    const pilotHeadrest = makeMesh('cockpit_headrest', makeRoundedBox(0.14 * S, 0.08 * S, 0.06 * S, 0.015 * S, 1, 2.4), matTrim);
    pilotHeadrest.position.set(0, bayY + 0.10 * S, L.torsoD * 0.31);
    const hudConsole = makeMesh('cockpit_hud_console', makeRoundedBox(0.28 * S, 0.12 * S, 0.03 * S, 0.008 * S, 1, 2.4), matFrame);
    hudConsole.position.set(0, bayY - 0.04 * S, L.torsoD * 0.48);
    hudConsole.rotation.x = -0.32;
    upperHost.add(pilotSeat, pilotHeadrest, hudConsole);
    mountSurfaceDecal('cockpit_hud_screen', hudConsole, matHud, [0.24 * S, 0.095 * S], { face: '-z', surfaceOffset: 0.004, parent: hudConsole });

    const cockpitPivot = markNamedPart(mountPivotAtLocal('cockpit_pivot', upperHost, [0, bayY - 0.17 * S, L.torsoD * 0.52], {
        role: 'cockpit_hatch', order: 'XYZ', axes: ['x'], limitsDeg: { x: [0, 68] }, defaultOpenRatio: openAmount
    }));
    const cockpitOffset = makeOffsetGroup(cockpitPivot, 'cockpit_hatch_offset', [openAmount * 1.02, 0, 0]);
    const hatchPlate = markNamedPart(makeMesh('cockpit_hatch_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.35 * S, 0.09 * S, 0.028 * S, bevSeg, smoothVal)), matArmor));
    hatchPlate.position.set(0, 0.17 * S, 0.045 * S);
    cockpitOffset.add(hatchPlate);
    mountSurfaceDecal('chest_unit_decal', hatchPlate, matDecalChest, [0.28 * S, 0.14 * S], { face: '+z', surfaceOffset: 0.0045, offsetUV: [0, 0.07 * S], conformToSurface: 'auto', parent: cockpitOffset });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cockpitOffset, [0, 0.10 * S, 0.095 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] }
    }));
    const coreRingGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.03 * S], [0.048 * S, 0.042 * S], [0, 0.042 * S]], lodSeg(14, 10));
    coreRingGeo.rotateX(Math.PI * 0.5);
    corePivot.add(makeMesh('reactor_bezel', coreRingGeo, matChrome));
    coreRingGeo.dispose();
    const coreLens = makeMesh('reactor_core_glow', makeRoundedBox(0.085 * S, 0.085 * S, 0.032 * S, 0.024 * S, 2, 2.4), matGlow, false);
    coreLens.position.set(0, 0, 0.024 * S);
    corePivot.add(coreLens);

    // ---- Neck Bridge & Armored Mech Head ----
    const neckGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.12 * S, 0.18 * S], [0, 0.18 * S]], lodSeg(12, 8));
    const neckCol = makeMesh('neck_column', neckGeo, matFrame);
    neckCol.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.04 * S), 0);
    upperHost.add(neckCol);
    neckGeo.dispose();

    const headCenterY = L.headH * 0.46;
    const helmCfg = {
        style: 'combat_helm',
        chinGuard: false,
        faceOpenHalfWDeg: 56,
        faceTopElevDeg: 26,
        faceBotElevDeg: -26,
        crownExpand: 0.055 * S,
        sideExpand: 0.045 * S,
        backExpand: 0.055 * S,
        wallThick: 0.032 * S,
        browOverhang: 0.032 * S,
        crownRidge: 0.038 * S
    };
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.12);
    const headShell = markNamedPart(makeMesh('mech_head_helmet', helmGeo, matArmor));
    headShell.position.set(0, headCenterY, 0);
    headPivot.add(headShell);

    const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored', domeBulge: 0.016 * S });
    const headVisor = markNamedPart(makeMesh('mech_head_visor', visorGeo, matGlow, false));
    headVisor.position.set(0, headCenterY, 0);
    headPivot.add(headVisor);

    const chinGuard = makeMesh('mech_head_chin', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.15 * S, 0.16 * S, 0.026 * S, bevSeg, smoothVal, 0.78)), matTrim);
    chinGuard.position.set(0, headCenterY - L.headH * 0.28, L.headH * 0.34);
    headPivot.add(chinGuard);

    const headCrest = makeMesh('mech_head_crest', bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.18 * S, 0.42 * S, 0.02 * S, bevSeg, smoothVal)), matTrim);
    headCrest.position.set(0, headCenterY + L.headH * 0.50, -0.02 * S);
    headPivot.add(headCrest);

    const browCam = makeMesh('mech_head_sensor', makeRoundedBox(0.08 * S, 0.06 * S, 0.08 * S, 0.012 * S, 1, 2.4), matGlow, false);
    browCam.position.set(0, headCenterY + L.headH * 0.42, L.headH * 0.32);
    headPivot.add(browCam);

    const headRearVent = makeMesh('mech_head_rear_vent', makeRecessedPanel(0.24 * S, 0.18 * S, 0.10 * S, 0.022 * S, 0.04 * S, 0.008 * S), matFrame);
    headRearVent.rotation.y = Math.PI;
    headRearVent.position.set(0, headCenterY - 0.02 * S, -L.headH * 0.44);
    headPivot.add(headRearVent);

    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const earPod = makeMesh(`head_ear_pod_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.22 * S, 0.024 * S, bevSeg, smoothVal)), matFrame);
        earPod.position.set(sgn * L.headH * 0.46, headCenterY - 0.02 * S, 0);
        headPivot.add(earPod);

        const vFin = makeMesh(`head_vfin_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.045 * S, 0.035 * S, 0.01 * S, 1, 2.5)), matChrome);
        vFin.position.set(sgn * 0.16 * S, headCenterY + L.headH * 0.46, L.headH * 0.34);
        vFin.rotation.z = sgn * 0.42;
        vFin.rotation.y = -sgn * 0.22;
        headPivot.add(vFin);
    }

    // ---- Articulated Pauldrons (Strictly Clear of Head) ----
    const shoulderYUpper = trunk.toUpperTorsoY(L.shoulderLocalY);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, upperHost, [sgn * (L.shoulderHalfW + 0.03 * S), shoulderYUpper + 0.06 * S, 0], {
            role: 'pauldron_lift', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-8, 38] : [-38, 8] }
        }));
        const pMain = makeMesh(`pauldron_armor_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S * bulkW, 0.32 * S, 0.46 * S * bulkW, 0.045 * S, bevSeg, smoothVal)), matArmor);
        pMain.position.set(sgn * 0.16 * S, 0.06 * S, 0);
        pMain.rotation.z = -sgn * 0.14;
        pPivot.add(pMain);

        const pTrim = makeMesh(`pauldron_trim_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S * bulkW, 0.08 * S, 0.48 * S * bulkW, 0.022 * S, bevSeg, smoothVal)), matTrim);
        pTrim.position.set(sgn * 0.17 * S, -0.08 * S, 0);
        pTrim.rotation.z = -sgn * 0.14;
        pPivot.add(pTrim);

        const pVent = makeMesh(`pauldron_vent_${tag}`, makeRecessedPanel(0.08 * S, 0.14 * S, 0.22 * S, 0.018 * S, 0.035 * S, 0.008 * S, { upAxis: sgn > 0 ? '+x' : '-x' }), matFrame);
        pVent.position.set(sgn * (0.31 * S * bulkW), 0.06 * S, 0);
        pPivot.add(pVent);

        if (sgn > 0) {
            mountSurfaceDecal('pauldron_l_decal', pMain, matDecalPauldron, [0.24 * S, 0.24 * S], { face: '+x', surfaceOffset: 0.005, conformToSurface: 'auto', parent: pPivot });
        }
    }

    // ---- Backpack Jump-Pack & Articulated Thrusters ----
    const packZ = -L.torsoD * 0.5 - 0.16 * S;
    const packBody = markNamedPart(makeMesh('backpack_housing', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.74, 0.50 * S, 0.34 * S, 0.042 * S, bevSeg, smoothVal)), matFrame));
    packBody.position.set(0, chestCenterY + 0.02 * S, packZ);
    upperHost.add(packBody);

    const packCap = makeMesh('backpack_armor_plate', bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.66, 0.34 * S, 0.12 * S, 0.03 * S, bevSeg, smoothVal)), matArmor);
    packCap.position.set(0, chestCenterY + 0.06 * S, packZ - 0.15 * S);
    upperHost.add(packCap);

    const packVent = makeMesh('backpack_radiator', makeRecessedPanel(0.32 * S, 0.16 * S, 0.10 * S, 0.022 * S, 0.04 * S, 0.008 * S), matTrim);
    packVent.rotation.y = Math.PI;
    packVent.position.set(0, chestCenterY + 0.08 * S, packZ - 0.20 * S);
    upperHost.add(packVent);

    let thrusterLPivot = null;
    let thrusterRPivot = null;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const tPivot = markNamedPart(mountPivotAtLocal(`thruster_${tag}_pivot`, upperHost, [sgn * 0.24 * S, chestCenterY - 0.16 * S, packZ - 0.06 * S], {
            role: 'thruster_vector', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
        }));
        const tOff = makeOffsetGroup(tPivot, `thruster_${tag}_offset`, [-0.28, 0, 0]);
        const nozGeo = makeLatheProfile([[0, 0], [0.095 * S, 0], [0.135 * S, -0.22 * S], [0.105 * S, -0.22 * S], [0, -0.14 * S]], lodSeg(14, 10));
        tOff.add(makeMesh(`thruster_nozzle_${tag}`, nozGeo, matFrame));
        nozGeo.dispose();
        const flameCore = makeMesh(`thruster_core_${tag}`, makeRoundedBox(0.11 * S, 0.08 * S, 0.11 * S, 0.03 * S, 1, 2.4), matGlow, false);
        flameCore.position.set(0, -0.15 * S, 0);
        tOff.add(flameCore);
        if (sgn > 0) thrusterLPivot = tPivot;
        else thrusterRPivot = tPivot;
    }

    // ---- Hero Asymmetry: Left Dorsal Missile Pod (Structure Knob) & Right Comms Mast ----
    if (hasMissilePods) {
        const podX = L.torsoW * 0.44 + 0.14 * S;
        const podY = trunk.toUpperTorsoY(L.torsoH + 0.20 * S);
        const podZ = -0.14 * S;
        makeStrutBetween('missile_pod_pylon', [L.torsoW * 0.34, chestCenterY + 0.18 * S, -0.16 * S], [podX, podY - 0.08 * S, podZ], [0.055 * S, 0.048 * S], matFrame, { parent: upperHost });

        const podBox = markNamedPart(makeMesh('shoulder_missile_pod', makeRecessedPanel(0.30 * S, 0.26 * S, 0.36 * S, 0.032 * S, 0.08 * S, 0.012 * S), matArmor));
        podBox.position.set(podX, podY, podZ);
        upperHost.add(podBox);

        for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 3; c++) {
                const wGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.05 * S], [0, 0.095 * S]], 8);
                wGeo.rotateX(Math.PI * 0.5);
                const wh = makeMesh(`missile_warhead_${r}_${c}`, wGeo, matWarhead);
                wh.position.set(podX + (c - 1) * 0.075 * S, podY + (r === 0 ? 0.048 : -0.048) * S, podZ + 0.11 * S);
                upperHost.add(wh);
                wGeo.dispose();
            }
        }

        const podLidPivot = markNamedPart(mountPivotAtLocal('pod_lid_pivot', upperHost, [podX, podY + 0.13 * S, podZ + 0.18 * S], {
            role: 'pod_lid', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-105, 0] }, defaultOpenRatio: openAmount
        }));
        const podLidOff = makeOffsetGroup(podLidPivot, 'pod_lid_offset', [-openAmount * 1.45, 0, 0]);
        const podLid = makeMesh('missile_pod_lid', bakeConvexEdgeHighlight(makeRoundedBox(0.29 * S, 0.25 * S, 0.035 * S, 0.012 * S, 1, 2.5)), matTrim);
        podLid.position.set(0, -0.125 * S, 0.018 * S);
        podLidOff.add(podLid);
    }

    const radarMount = makeMesh('right_sensor_pylon', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.20 * S, 0.025 * S, bevSeg, smoothVal)), matFrame);
    radarMount.position.set(-(L.torsoW * 0.38), trunk.toUpperTorsoY(L.torsoH + 0.12 * S), -0.18 * S);
    const commsBlade = makeMesh('right_comms_mast', bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.56 * S, 0.08 * S, 0.01 * S, 1, 2.5)), matTrim);
    commsBlade.position.set(-(L.torsoW * 0.38), trunk.toUpperTorsoY(L.torsoH + 0.42 * S), -0.22 * S);
    commsBlade.rotation.x = -0.18;
    upperHost.add(radarMount, commsBlade);

    // ---- Skinned + Armored Bipedal Legs with Telescoping Knee Pistons ----
    const buildMechLeg = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`mech_leg_${side}`, matFrame, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: L.rLegUpper, rJoint: L.rLegJoint, rEnd: L.rLegEnd,
            radialSeg: lodSeg(12, 8), rings: 10,
            origin: [sgn * L.hipHalfW, -0.02 * S, 0],
            restAngleZDeg: 0, lowerBendXDeg: 0,
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            isLeg: true, parent: hipsPivot
        });
        registerJoint(leg.upperBone, { ...leg.jointSpecs.upper, limitsDeg: { x: [-34, 28], y: [-18, 18], z: sgn > 0 ? [-8, 22] : [-22, 8] } });
        registerJoint(leg.lowerBone, { ...leg.jointSpecs.lower, limitsDeg: { x: [0, 105] } });

        const thighArmor = makeMesh(`thigh_armor_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S * bulkW, L.upperLegLen * 0.78, 0.36 * S * bulkW, 0.042 * S, bevSeg, smoothVal)), matArmor);
        thighArmor.position.set(0, -L.upperLegLen * 0.48, 0.02 * S);
        leg.upperAttachFrame.add(thighArmor);

        const kneeDrumGeo = makeLatheProfile([[0, -0.16 * S], [0.125 * S, -0.16 * S], [0.125 * S, 0.16 * S], [0, 0.16 * S]], lodSeg(12, 8));
        kneeDrumGeo.rotateZ(Math.PI * 0.5);
        const kneeDrum = makeMesh(`knee_drum_${side}`, kneeDrumGeo, matFrame);
        leg.lowerAttachFrame.add(kneeDrum);
        kneeDrumGeo.dispose();

        const kneeGuard = makeMesh(`knee_guard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.14 * S, 0.032 * S, bevSeg, smoothVal)), matTrim);
        kneeGuard.position.set(0, 0.04 * S, 0.19 * S);
        kneeGuard.rotation.x = -0.14;
        leg.lowerAttachFrame.add(kneeGuard);

        const shinGreave = makeMesh(`shin_greave_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S * bulkW, L.lowerLegLen * 0.76, 0.40 * S * bulkW, 0.045 * S, bevSeg, smoothVal, 0.86)), matArmor);
        shinGreave.position.set(0, -L.lowerLegLen * 0.50, 0.02 * S);
        leg.lowerAttachFrame.add(shinGreave);

        const calfVent = makeMesh(`calf_thruster_${side}`, makeRecessedPanel(0.18 * S, 0.20 * S, 0.10 * S, 0.022 * S, 0.04 * S, 0.008 * S), matFrame);
        calfVent.rotation.y = Math.PI;
        calfVent.position.set(0, -L.lowerLegLen * 0.40, -0.20 * S * bulkW);
        leg.lowerAttachFrame.add(calfVent);

        buildTelescopingPiston(`knee_piston_${side}`, leg.upperAttachFrame, [0, -L.upperLegLen * 0.42, -0.18 * S], leg.lowerAttachFrame, [0, -L.lowerLegLen * 0.34, -0.16 * S], [0.038 * S, 0.022 * S], { cylinder: matFrame, rod: matChrome });

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const footHost = footPivot ?? leg.lowerAttachFrame;
        const footBaseY = footPivot ? 0 : -L.lowerLegLen;

        const footGroup = makeGroup(`mech_foot_${side}`);
        footGroup.position.set(0, footBaseY, 0);
        footHost.add(footGroup);

        const ankleGuard = makeMesh(`ankle_guard_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.12 * S, 0.30 * S, 0.026 * S, bevSeg, smoothVal)), matTrim);
        ankleGuard.position.set(0, -0.02 * S, 0.04 * S);
        const footSole = makeMesh(`foot_sole_${side}`, makeRoundedBox(0.36 * S, 0.07 * S, 0.56 * S, 0.02 * S, 2, 2.4), matRubber);
        footSole.position.set(0, -L.soleH + 0.035 * S, 0.08 * S);
        const heelSpur = makeMesh(`foot_heel_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.10 * S, 0.20 * S, 0.022 * S, bevSeg, smoothVal)), matArmor);
        heelSpur.position.set(0, -L.soleH + 0.095 * S, -0.14 * S);
        footGroup.add(ankleGuard, footSole, heelSpur);

        for (const tSgn of [-1, 1]) {
            const toe = makeMesh(`foot_toe_${side}_${tSgn > 0 ? 'in' : 'out'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.28 * S, 0.025 * S, bevSeg, smoothVal)), matArmor);
            toe.position.set(tSgn * 0.105 * S, -L.soleH + 0.095 * S, 0.24 * S);
            footGroup.add(toe);
        }

        return leg;
    };

    const legL = buildMechLeg('l');
    const legR = buildMechLeg('r');

    // ---- Skinned + Armored Bipedal Arms with Asymmetric Forearm Gear ----
    const buildMechArm = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`mech_arm_${side}`, matFrame, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: L.rLimbUpper, rJoint: L.rLimbJoint, rEnd: L.rLimbEnd,
            radialSeg: lodSeg(12, 8), rings: 10,
            origin: [sgn * L.shoulderHalfW, shoulderYUpper, 0],
            restAngleZDeg: sgn * 10, lowerBendXDeg: -16,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            isLeg: false, parent: upperHost
        });
        registerJoint(arm.upperBone, { ...arm.jointSpecs.upper, limitsDeg: { x: [-95, 45], y: [-35, 35], z: sgn > 0 ? [-10, 75] : [-75, 10] } });
        registerJoint(arm.lowerBone, { ...arm.jointSpecs.lower, limitsDeg: { x: [-110, 0] } });

        const bicepArmor = makeMesh(`bicep_armor_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S * bulkW, L.upperArmLen * 0.72, 0.26 * S * bulkW, 0.036 * S, bevSeg, smoothVal)), matTrim);
        bicepArmor.position.set(0, -L.upperArmLen * 0.48, 0);
        arm.upperAttachFrame.add(bicepArmor);

        const elbowDrumGeo = makeLatheProfile([[0, -0.13 * S], [0.105 * S, -0.13 * S], [0.105 * S, 0.13 * S], [0, 0.13 * S]], lodSeg(10, 8));
        elbowDrumGeo.rotateZ(Math.PI * 0.5);
        arm.lowerAttachFrame.add(makeMesh(`elbow_drum_${side}`, elbowDrumGeo, matFrame));
        elbowDrumGeo.dispose();

        const gauntlet = makeMesh(`forearm_gauntlet_${side}`, bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S * bulkW, L.lowerArmLen * 0.78, 0.28 * S * bulkW, 0.038 * S, bevSeg, smoothVal, 0.92)), matArmor);
        gauntlet.position.set(0, -L.lowerArmLen * 0.48, 0.01 * S);
        arm.lowerAttachFrame.add(gauntlet);

        if (side === 'l') {
            const buckler = makeMesh('forearm_l_buckler', bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.52 * S, 0.34 * S, 0.028 * S, bevSeg, smoothVal)), matTrim);
            buckler.position.set(0.16 * S * bulkW, -L.lowerArmLen * 0.46, 0.04 * S);
            arm.lowerAttachFrame.add(buckler);
        } else {
            const cannonHousing = makeMesh('forearm_r_autocannon', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.28 * S, 0.16 * S, 0.025 * S, bevSeg, smoothVal)), matFrame);
            cannonHousing.position.set(-0.17 * S * bulkW, -L.lowerArmLen * 0.44, 0.06 * S);
            arm.lowerAttachFrame.add(cannonHousing);
            for (const bOff of [-0.032, 0.032]) {
                const bGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, -0.34 * S], [0, -0.34 * S]], 8);
                const bMesh = makeMesh(`wrist_barrel_${bOff > 0 ? 'a' : 'b'}`, bGeo, matChrome);
                bMesh.position.set(-0.17 * S * bulkW, -L.lowerArmLen * 0.56, 0.06 * S + bOff * S);
                arm.lowerAttachFrame.add(bMesh);
                bGeo.dispose();
            }
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matFrame, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, isWristPivot: Boolean(handPivot), scale: S * 1.45
        });

        return { arm, mitten };
    };

    const { arm: armL, mitten: mittenL } = buildMechArm('l');
    const { arm: armR, mitten: mittenR } = buildMechArm('r');

    // ---- Sockets (Mandatory Biped + Role Extensions) ----
    if (mittenR) {
        addSocket('hand_r', mittenR.host, mittenR.gripLocalPos, armR.handSocketForwardRot, {
            accepts: ['weapon_melee', 'weapon_ranged', 'tool'],
            tagRotOffsets: { weapon_ranged: [-Math.PI * 0.5, 0, 0] }
        });
    }
    if (mittenL) {
        addSocket('hand_l', mittenL.host, mittenL.gripLocalPos, armL.handSocketForwardRot, {
            accepts: ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: { shield: [-Math.PI * 0.5, 0, 0] }
        });
    }
    addSocket('head_top', headPivot, [0, L.headH + 0.04 * S, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headH * 0.44, headRz: L.headH * 0.44, hairCrownExpand: 0 }
    });
    addSocket('back_mount', upperHost, [0, chestCenterY, packZ - 0.24 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth: armorBulk, pauldronsTier: 3, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', upperHost, [-(L.torsoW * 0.42), trunk.toUpperTorsoY(L.torsoH + 0.16 * S), -0.04 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    if (thrusterLPivot) {
        addSocket('thruster_fx_l', thrusterLPivot, [0, -0.22 * S, -0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }
    if (thrusterRPivot) {
        addSocket('thruster_fx_r', thrusterRPivot, [0, -0.22 * S, -0.06 * S], [0, Math.PI, 0], { accepts: ['vfx_thruster'] });
    }

    // ---- Analytical Physics Colliders ----
    addAutoCollider(animGroup, { name: 'col_mech_capsule', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(chestMain, { name: 'col_mech_torso', type: 'box', parentNode: upperHost, layer: 'character' });
    addAutoCollider(headShell, { name: 'col_mech_head', type: 'sphere', parentNode: headPivot, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        subArchetype: meta.subArchetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: ({ alignShiftY }) => ({
            legLength: Number(L.legLength.toFixed(4)),
            hipHeight: Number((L.hipY + alignShiftY).toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        })
    });
}