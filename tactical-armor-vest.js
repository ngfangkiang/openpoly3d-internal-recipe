// Asset: tactical_armor_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Conformed ballistic carrier + chamfered SAPI plates + articulated admin pouch + MOLLE mag rig + comms/chem-light asymmetry.

export const meta = {
    id: 'tactical_armor_vest',
    name: 'Tactical Armor Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'articulated_pouch', 'modular_molle'],
    sceneTags: ['tactical', 'armor', 'vest', 'wearable', 'scifi_trooper', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'urban_specops', 'desert_coyote'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 },
        pouchCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasRearPack: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Ranger Standard', values: { colorway: 'ranger_olive', pauldronsTier: 2, scale: 1.0, pouchCount: 3, hasRearPack: true, openAmount: 0.0, nightMode: false } },
        compact_min: { label: 'Recon Plate Carrier', values: { colorway: 'urban_specops', pauldronsTier: 1, scale: 0.85, pouchCount: 2, hasRearPack: false, openAmount: 0.0, nightMode: false } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'desert_coyote', pauldronsTier: 3, scale: 1.15, pouchCount: 4, hasRearPack: true, openAmount: 0.2, nightMode: false } },
        night_or_state: { label: 'Night Ops Open', values: { colorway: 'urban_specops', pauldronsTier: 2, scale: 1.0, pouchCount: 4, hasRearPack: true, openAmount: 0.8, nightMode: true } },
        alt_silhouette: { label: 'Desert Skirmisher', values: { colorway: 'desert_coyote', pauldronsTier: 1, scale: 1.0, pouchCount: 3, hasRearPack: false, openAmount: 0.4, nightMode: false } }
    },
    relatedAssets: ['tactical_combat_helmet', 'nvg_flip_goggles', 'tactical_assault_pack', 'combat_utility_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeGroup, makeOffsetGroup, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeCurvedPatch,
        createHumanoidTorsoSpec, makeConformedGarmentShell,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'urban_specops', 'desert_coyote'], 'ranger_olive');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);
    const pouchCount = clampInt(options.pouchCount, 2, 4, 3);
    const hasRearPack = options.hasRearPack !== undefined ? Boolean(options.hasRearPack) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, pauldronsTier, scale: S, pouchCount, hasRearPack, openAmount, nightMode });

    const PALETTES = {
        ranger_olive: { cordura: '#4A5D46', plate: '#2F3830', strap: '#363E34', liner: '#262B28', metal: '#7D8792', accent: '#D4A24C', glow: '#39FF88', patchBg: '#2B3529', patchInk: '#E8D5A3' },
        urban_specops: { cordura: '#343B46', plate: '#222730', strap: '#2A303A', liner: '#1C2026', metal: '#98A4B3', accent: '#4FA8FF', glow: '#00E5FF', patchBg: '#1D2430', patchInk: '#7DD3FC' },
        desert_coyote: { cordura: '#9A815E', plate: '#6E5A41', strap: '#5A4834', liner: '#3A3128', metal: '#B89A68', accent: '#E07A38', glow: '#FF9E2C', patchBg: '#5A4733', patchInk: '#FFF1D6' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', { pauldronsTier, buildWidth: roleProfile.hostBuildWidth, fitClearance: 1.0 });

    const L = strictLayout({
        S,
        torsoH: 0.56 * S,
        chestRx: Math.max(0.20 * S, (clr.torsoHalfW || 0.21) * S),
        chestRz: Math.max(0.14 * S, ((clr.torsoDepth || 0.28) * 0.5) * S),
        vestYBot: 0.06 * S,
        vestYTop: 0.50 * S,
        plateW: 0.29 * S,
        plateH: 0.34 * S,
        plateD: 0.028 * S,
        cummerH: 0.14 * S,
        cummerY: 0.16 * S,
        pouchW: 0.068 * S,
        pouchH: 0.135 * S,
        pouchD: 0.048 * S,
        adminW: 0.17 * S,
        adminH: 0.105 * S,
        adminD: 0.036 * S,
        radioW: 0.062 * S,
        radioH: 0.115 * S,
        radioD: 0.042 * S,
        packW: 0.25 * S,
        packH: 0.30 * S,
        packD: 0.095 * S,
        pauldronScale: pauldronsTier === 3 ? 1.18 : 0.96,
        rAnt: 0.005 * S,
        rGlow: 0.0085 * S,
        rRivet: 0.007 * S,
        pouchCount,
        pauldronsTier,
        hasRearPack
    });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        chestRx: L.chestRx,
        chestRz: L.chestRz,
        waistTuck: 0.86,
        hipFlare: 0.96,
        lordosisArch: 0.012 * S
    });

    const matCordura = makeMat('mat_vest_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matPlate = makeMat('mat_plate_ceramic', 'secondary_trim', {
        color: pal.plate, roughness: 0.56, metalness: 0.08, microKind: 'carbon_weave', weathering: 'subtle'
    });
    const matStrap = makeMat('mat_webbing_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'leather'
    });
    const matLiner = makeMat('mat_pad_mesh', 'cloth_accent', {
        color: pal.liner, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_metal_buckle', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matAccent = makeMat('mat_tactical_accent', 'secondary_trim', {
        color: pal.accent, roughness: 0.44, metalness: 0.14
    });
    const matLens = makeMat('mat_radio_screen', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.72, depthWrite: false
    });
    const matEmissive = makeMat('mat_tac_emissive', 'emissive_core', {
        color: pal.glow, roughness: 0.14, metalness: 0.08,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.20,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matPatch = makeCanvasDecal('mat_morale_patch', (ctx, w, h) => {
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.56);
        ctx.lineTo(w * 0.50, h * 0.24);
        ctx.lineTo(w * 0.74, h * 0.56);
        ctx.lineWidth = 14;
        ctx.stroke();
        ctx.fillStyle = pal.patchInk;
        ctx.font = 'bold 34px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('OP3D // 01', w * 0.50, h * 0.82, w * 0.82);
    }, { width: 256, height: 160, roughness: 0.82, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_vest_cordura) matByName.mat_vest_cordura.color.set(p.cordura);
        if (matByName.mat_plate_ceramic) matByName.mat_plate_ceramic.color.set(p.plate);
        if (matByName.mat_webbing_strap) matByName.mat_webbing_strap.color.set(p.strap);
        if (matByName.mat_pad_mesh) matByName.mat_pad_mesh.color.set(p.liner);
        if (matByName.mat_metal_buckle) matByName.mat_metal_buckle.color.set(p.metal);
        if (matByName.mat_tactical_accent) matByName.mat_tactical_accent.color.set(p.accent);
        if (matByName.mat_tac_emissive) {
            matByName.mat_tac_emissive.color.set(p.glow);
            setDayEmissive(matByName.mat_tac_emissive, p.glow, 0.20);
            setNightEmissive(matByName.mat_tac_emissive, p.glow, 1.35);
        }
    });

    const vestBodyGroup = markNamedPart(makeGroup('vest_body_group'));
    vestBodyGroup.position.set(0, -L.torsoH * 0.50, 0);
    animGroup.add(vestBodyGroup);

    // Primary: Inner breathable mesh liner + outer conformed ballistic carrier shell
    const linerGeo = makeConformedGarmentShell(torsoSpec, L.vestYBot, L.vestYTop, {
        segY: 12, segA: 24, clearance: 0.008 * S, thickness: 0.012 * S, registerLayer: true
    });
    vestBodyGroup.add(markNamedPart(makeMesh('vest_inner_liner', linerGeo, matLiner)));

    const carrierGeo = makeConformedGarmentShell(torsoSpec, L.vestYBot + 0.015 * S, L.vestYTop - 0.015 * S, {
        segY: 14, segA: 24, clearance: 0.014 * S, thickness: 0.018 * S, isArmorPlate: true, registerLayer: true
    });
    vestBodyGroup.add(markNamedPart(makeMesh('vest_ballistic_carrier', carrierGeo, matCordura)));

    // Sculpted chamfered SAPI plate silhouette (front +Z and rear -Z)
    const sapiPts = [
        [-L.plateW * 0.48, -L.plateH * 0.48],
        [L.plateW * 0.48, -L.plateH * 0.48],
        [L.plateW * 0.50, L.plateH * 0.18],
        [L.plateW * 0.28, L.plateH * 0.50],
        [-L.plateW * 0.28, L.plateH * 0.50],
        [-L.plateW * 0.50, L.plateH * 0.18]
    ];
    const frontMid = torsoSpec.evalOuterAtY(0.28 * S, 0.004 * S);
    const frontPlateGeo = makeBeveledExtrude(sapiPts, L.plateD, 0.007 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.012 * S });
    const frontPlate = markNamedPart(makeMesh('front_sapi_plate', frontPlateGeo, matPlate));
    frontPlate.position.set(0, 0.28 * S, frontMid.cz + frontMid.rz + L.plateD * 0.22);
    vestBodyGroup.add(frontPlate);

    const rearPlateGeo = makeBeveledExtrude(sapiPts, L.plateD, 0.007 * S, { axis: 'z', bevelSegments: 2, cornerRadius: 0.012 * S });
    const rearPlate = markNamedPart(makeMesh('rear_sapi_plate', rearPlateGeo, matPlate));
    rearPlate.position.set(0, 0.28 * S, frontMid.cz - frontMid.rz - L.plateD * 0.22);
    vestBodyGroup.add(rearPlate);

    // Ballistic collar / neck yoke guard
    const topSlice = torsoSpec.evalOuterAtY(L.vestYTop - 0.01 * S, 0.004 * S);
    const collarArc = markNamedPart(makeMesh('ballistic_collar_rear', makeTaperedTube([
        [-topSlice.rx * 0.62, L.vestYTop + 0.015 * S, topSlice.cz + 0.01 * S],
        [-topSlice.rx * 0.42, L.vestYTop + 0.048 * S, topSlice.cz - topSlice.rz * 0.78],
        [0, L.vestYTop + 0.056 * S, topSlice.cz - topSlice.rz * 0.94],
        [topSlice.rx * 0.42, L.vestYTop + 0.048 * S, topSlice.cz - topSlice.rz * 0.78],
        [topSlice.rx * 0.62, L.vestYTop + 0.015 * S, topSlice.cz + 0.01 * S]
    ], 0.024 * S, 16, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0] }), matCordura));
    vestBodyGroup.add(collarArc);

    // Shoulder yoke straps + quick-release Cobra buckles + optional articulated pauldrons
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const shX = sgn * topSlice.rx * 0.68;
        const strapPts = [
            [shX, L.vestYTop - 0.07 * S, topSlice.cz + topSlice.rz * 0.85],
            [shX * 1.04, L.vestYTop + 0.032 * S, topSlice.cz + topSlice.rz * 0.22],
            [shX * 1.04, L.vestYTop + 0.034 * S, topSlice.cz - topSlice.rz * 0.28],
            [shX, L.vestYTop - 0.07 * S, topSlice.cz - topSlice.rz * 0.85]
        ];
        const shStrap = markNamedPart(makeMesh(`shoulder_yoke_strap_${tag}`, makeTaperedTube(strapPts, 0.036 * S, 14, 8, {
            profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0]
        }), matStrap));
        vestBodyGroup.add(shStrap);

        const shPad = makeMesh(`shoulder_pad_${tag}`, makeRoundedBox(0.088 * S, 0.026 * S, 0.145 * S, 0.008 * S, 2, 2.4), matCordura);
        shPad.position.set(shX * 1.05, L.vestYTop + 0.036 * S, topSlice.cz - 0.01 * S);
        vestBodyGroup.add(shPad);

        const buckle = makeMesh(`shoulder_cobra_buckle_${tag}`, makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.005 * S, 2, 2.3), matMetal);
        buckle.position.set(shX, L.vestYTop - 0.052 * S, topSlice.cz + topSlice.rz * 0.88);
        const buckleClip = makeMesh(`shoulder_buckle_clip_${tag}`, makeRoundedBox(0.032 * S, 0.018 * S, 0.028 * S, 0.004 * S, 2, 2.2), matAccent);
        buckleClip.position.set(shX, L.vestYTop - 0.052 * S, topSlice.cz + topSlice.rz * 0.90);
        vestBodyGroup.add(buckle, buckleClip);

        if (pauldronsTier >= 2) {
            const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${tag}_pivot`, vestBodyGroup, [
                sgn * (topSlice.rx + 0.018 * S), L.vestYTop - 0.02 * S, topSlice.cz
            ], {
                role: 'shoulder_guard', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                limitsDeg: sgn > 0 ? { z: [-10, 45] } : { z: [-45, 10] }
            }));
            const pOffset = makeOffsetGroup(pPivot, `pauldron_${tag}_offset`, { rot: [0, 0, sgn * (-0.18 - (pauldronsTier === 3 ? 0.05 : 0))] });
            const guardShell = makeMesh(`pauldron_plate_${tag}`, makeCurvedPatch(0.16 * S * L.pauldronScale, 0.15 * S * L.pauldronScale, 0.018 * S, 2.4 / S, 1.4 / S, { segX: 10, segY: 8, oval: 0.45 }), matPlate);
            guardShell.rotation.y = sgn * Math.PI * 0.5;
            guardShell.position.set(sgn * 0.042 * S * L.pauldronScale, -0.055 * S * L.pauldronScale, 0);
            const guardTrim = makeMesh(`pauldron_trim_${tag}`, makeRoundedBox(0.026 * S, 0.034 * S, 0.12 * S * L.pauldronScale, 0.006 * S, 2, 2.4), matStrap);
            guardTrim.position.set(sgn * 0.026 * S, -0.012 * S, 0);
            pOffset.add(guardShell, guardTrim);
            for (const rz of [-0.042 * S, 0.042 * S]) {
                const rivet = makeMesh(`pauldron_rivet_${tag}_${rz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.rRivet * 2, L.rRivet * 2, L.rRivet * 2, L.rRivet * 0.6, 2, 2.2), matMetal);
                rivet.position.set(sgn * 0.056 * S * L.pauldronScale, -0.032 * S, rz);
                pOffset.add(rivet);
            }
        }
        if (idx === 0) {
            // Left shoulder top IR strobe beacon (top-down & night hero detail)
            const strobeBase = makeMesh('shoulder_ir_strobe_base', makeRoundedBox(0.046 * S, 0.018 * S, 0.058 * S, 0.005 * S, 2, 2.3), matPlate);
            strobeBase.position.set(shX * 1.05, L.vestYTop + 0.054 * S, topSlice.cz - 0.01 * S);
            const strobeDome = makeMesh('shoulder_ir_strobe_lens', makeRoundedBox(0.026 * S, 0.014 * S, 0.026 * S, 0.006 * S, 2, 2.4), matEmissive, false);
            strobeDome.position.set(shX * 1.05, L.vestYTop + 0.066 * S, topSlice.cz - 0.01 * S);
            vestBodyGroup.add(strobeBase, strobeDome);
        }
    }

    // Side cummerbund panels + quick-release side buckles + MOLLE webbing rows
    const cumSlice = torsoSpec.evalOuterAtY(L.cummerY, 0.004 * S);
    for (const sgn of [1, -1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const cumPanel = markNamedPart(makeMesh(`cummerbund_panel_${tag}`, makeRoundedBox(0.028 * S, L.cummerH, cumSlice.rz * 1.55, 0.008 * S, 2, 2.3), matCordura));
        cumPanel.position.set(sgn * (cumSlice.rx + 0.006 * S), L.cummerY, cumSlice.cz);
        vestBodyGroup.add(cumPanel);

        for (let r = 0; r < 3; r++) {
            const ry = L.cummerY + (r - 1) * 0.038 * S;
            const molleSide = makeMesh(`cummerbund_molle_${tag}_${r}`, makeRoundedBox(0.014 * S, 0.016 * S, cumSlice.rz * 1.38, 0.003 * S, 2, 2.2), matStrap);
            molleSide.position.set(sgn * (cumSlice.rx + 0.021 * S), ry, cumSlice.cz);
            vestBodyGroup.add(molleSide);
        }

        const sideBuckle = makeMesh(`cummerbund_buckle_${tag}`, makeRoundedBox(0.024 * S, 0.052 * S, 0.042 * S, 0.005 * S, 2, 2.3), matMetal);
        sideBuckle.position.set(sgn * (cumSlice.rx + 0.014 * S), L.cummerY, cumSlice.cz + cumSlice.rz * 0.72);
        vestBodyGroup.add(sideBuckle);
    }

    // Front MOLLE webbing rows on chest plate
    const frontSurfaceZ = frontMid.cz + frontMid.rz + L.plateD * 0.72;
    for (let r = 0; r < 4; r++) {
        const wy = 0.145 * S + r * 0.042 * S;
        const wSpan = r === 3 ? L.plateW * 0.72 : L.plateW * 0.88;
        const webbing = makeMesh(`front_molle_row_${r}`, makeRoundedBox(wSpan, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.2), matStrap);
        webbing.position.set(0, wy, frontSurfaceZ);
        vestBodyGroup.add(webbing);
    }

    // Articulated Front Chest Admin Pouch (recessed pocket + hinged flap_lid_pivot + morale patch decal)
    const adminY = 0.345 * S;
    const adminZ = frontSurfaceZ + L.adminD * 0.42;
    const adminPocket = markNamedPart(makeMesh('chest_admin_pocket', makeRecessedPanel(L.adminW, L.adminH, L.adminD, 0.014 * S, 0.020 * S, 0.005 * S, { face: '+z' }), matCordura));
    adminPocket.position.set(0, adminY, adminZ);
    vestBodyGroup.add(adminPocket);

    const innerCard = makeMesh('admin_inner_tac_card', makeRoundedBox(L.adminW * 0.68, L.adminH * 0.62, 0.008 * S, 0.002 * S, 2, 2.2), matAccent);
    innerCard.position.set(0, adminY - 0.004 * S, adminZ - 0.002 * S);
    vestBodyGroup.add(innerCard);

    const flapLidPivot = markNamedPart(mountPivotAtLocal('flap_lid_pivot', vestBodyGroup, [
        0, adminY + L.adminH * 0.50, adminZ + L.adminD * 0.42
    ], {
        role: 'pouch_flap', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }, defaultOpenRatio: openAmount
    }));
    const flapLidOffset = makeOffsetGroup(flapLidPivot, 'flap_lid_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const flapMesh = markNamedPart(makeMesh('admin_pouch_lid', makeRoundedBox(L.adminW * 1.02, L.adminH * 0.92, 0.014 * S, 0.004 * S, 2, 2.3), matCordura));
    flapMesh.position.set(0, -L.adminH * 0.46, 0.007 * S);
    const flapTab = makeMesh('admin_lid_pull_tab', makeRoundedBox(0.036 * S, 0.022 * S, 0.012 * S, 0.003 * S, 2, 2.2), matStrap);
    flapTab.position.set(0, -L.adminH * 0.96, 0.009 * S);
    flapLidOffset.add(flapMesh, flapTab);

    mountSurfaceDecal('morale_patch_decal', flapMesh, matPatch, [L.adminW * 0.72, L.adminH * 0.56], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: flapLidOffset
    });

    // Front Magazine Pouches (structure knob pouchCount: 2..4)
    const magSpacing = L.pouchW + 0.012 * S;
    const magStartX = -((pouchCount - 1) * magSpacing) * 0.5;
    const magY = 0.165 * S;
    const magZ = frontSurfaceZ + L.pouchD * 0.45;
    for (let i = 0; i < pouchCount; i++) {
        const px = magStartX + i * magSpacing;
        const pouchBody = markNamedPart(makeMesh(`mag_pouch_${i + 1}`, makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.008 * S, 2, 2.3), matCordura));
        pouchBody.position.set(px, magY, magZ);
        const magTop = makeMesh(`mag_insert_${i + 1}`, makeRoundedBox(L.pouchW * 0.76, 0.044 * S, L.pouchD * 0.64, 0.005 * S, 2, 2.2), matPlate);
        magTop.position.set(px, magY + L.pouchH * 0.54, magZ - 0.002 * S);
        const bungee = makeMesh(`mag_bungee_${i + 1}`, makeTaperedTube([
            [px - L.pouchW * 0.24, magY + L.pouchH * 0.36, magZ + L.pouchD * 0.46],
            [px, magY + L.pouchH * 0.74, magZ + L.pouchD * 0.10],
            [px + L.pouchW * 0.24, magY + L.pouchH * 0.36, magZ + L.pouchD * 0.46]
        ], 0.004 * S, 10, 6), matStrap);
        const pullTab = makeMesh(`mag_pull_tab_${i + 1}`, makeRoundedBox(0.026 * S, 0.018 * S, 0.014 * S, 0.003 * S, 2, 2.2), matAccent);
        pullTab.position.set(px, magY + L.pouchH * 0.72, magZ + L.pouchD * 0.24);
        vestBodyGroup.add(pouchBody, magTop, bungee, pullTab);
    }

    // Asymmetric Left-Chest Tactical Comms Radio (+X)
    const radioPos = [L.plateW * 0.50, 0.335 * S, frontSurfaceZ + L.radioD * 0.25];
    const radioBody = markNamedPart(makeMesh('chest_comms_radio', makeRoundedBox(L.radioW, L.radioH, L.radioD, 0.008 * S, 2, 2.3), matPlate));
    radioBody.position.set(radioPos[0], radioPos[1], radioPos[2]);
    const radioScreen = makeMesh('radio_display_glass', makeRoundedBox(L.radioW * 0.68, L.radioH * 0.28, 0.008 * S, 0.002 * S, 2, 2.2), matLens, false);
    radioScreen.position.set(radioPos[0], radioPos[1] + L.radioH * 0.16, radioPos[2] + L.radioD * 0.48);
    const radioLed = makeMesh('radio_status_led', makeRoundedBox(0.010 * S, 0.010 * S, 0.010 * S, 0.003 * S, 2, 2.2), matEmissive, false);
    radioLed.position.set(radioPos[0] + L.radioW * 0.24, radioPos[1] + L.radioH * 0.36, radioPos[2] + L.radioD * 0.48);
    const radioKnob = makeMesh('radio_freq_knob', makeRoundedBox(0.016 * S, 0.022 * S, 0.016 * S, 0.005 * S, 2, 2.2), matMetal);
    radioKnob.position.set(radioPos[0] - L.radioW * 0.22, radioPos[1] + L.radioH * 0.56, radioPos[2]);
    const radioAnt = markNamedPart(makeMesh('radio_whip_antenna', makeTaperedTube([
        [radioPos[0] + L.radioW * 0.20, radioPos[1] + L.radioH * 0.48, radioPos[2]],
        [radioPos[0] + L.radioW * 0.30, radioPos[1] + L.radioH * 1.45, radioPos[2] - 0.018 * S],
        [radioPos[0] + L.radioW * 0.36, radioPos[1] + L.radioH * 2.15, radioPos[2] - 0.042 * S]
    ], [L.rAnt * 1.4, L.rAnt * 0.7], 10, 6), matPlate));
    vestBodyGroup.add(radioBody, radioScreen, radioLed, radioKnob, radioAnt);

    // Asymmetric Right-Chest Chem-Light Glowstick & Carabiner (-X)
    const glowPos = [-L.plateW * 0.48, 0.335 * S, frontSurfaceZ + 0.014 * S];
    const glowStick = markNamedPart(makeMesh('tactical_chemlight', makeTaperedTube([
        [glowPos[0], glowPos[1] - 0.055 * S, glowPos[2]],
        [glowPos[0] - 0.006 * S, glowPos[1] + 0.055 * S, glowPos[2]]
    ], L.rGlow, 8, 8), matEmissive, false));
    const glowLoop = makeMesh('chemlight_elastic_loop', makeRoundedBox(0.032 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.2), matStrap);
    glowLoop.position.set(glowPos[0], glowPos[1], glowPos[2] - 0.004 * S);
    const carabiner = makeMesh('chest_carabiner', makeRoundedBox(0.028 * S, 0.046 * S, 0.012 * S, 0.005 * S, 2, 2.3), matMetal);
    carabiner.position.set(glowPos[0] - 0.036 * S, glowPos[1] + 0.012 * S, glowPos[2]);
    vestBodyGroup.add(glowStick, glowLoop, carabiner);

    // Rear Back-3/4 Polish: Drag Handle + Rear MOLLE + Optional Hydration/Utility Pack
    const rearSurfaceZ = frontMid.cz - frontMid.rz - L.plateD * 0.72;
    const dragHandle = markNamedPart(makeMesh('rear_drag_handle', makeTaperedTube([
        [-0.068 * S, 0.43 * S, rearSurfaceZ + 0.008 * S],
        [-0.052 * S, 0.455 * S, rearSurfaceZ - 0.028 * S],
        [0.052 * S, 0.455 * S, rearSurfaceZ - 0.028 * S],
        [0.068 * S, 0.43 * S, rearSurfaceZ + 0.008 * S]
    ], 0.012 * S, 12, 6, { profile: 'strap', aspect: 0.55 }), matStrap));
    vestBodyGroup.add(dragHandle);

    for (let r = 0; r < 4; r++) {
        const ry = 0.145 * S + r * 0.048 * S;
        const rWeb = makeMesh(`rear_molle_row_${r}`, makeRoundedBox(L.plateW * 0.84, 0.016 * S, 0.012 * S, 0.003 * S, 2, 2.2), matStrap);
        rWeb.position.set(0, ry, rearSurfaceZ);
        vestBodyGroup.add(rWeb);
    }

    if (hasRearPack) {
        const packZ = rearSurfaceZ - L.packD * 0.46;
        const packY = 0.275 * S;
        const rearPack = markNamedPart(makeMesh('rear_hydration_pack', makeRoundedBox(L.packW, L.packH, L.packD, 0.018 * S, 2, 2.4), matCordura));
        rearPack.position.set(0, packY, packZ);
        vestBodyGroup.add(rearPack);

        const rearLidPivot = markNamedPart(mountPivotAtLocal('rear_pack_lid_pivot', vestBodyGroup, [
            0, packY + L.packH * 0.44, packZ + L.packD * 0.38
        ], {
            role: 'pack_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-90, 0] }, defaultOpenRatio: openAmount * 0.6
        }));
        const rearLidOffset = makeOffsetGroup(rearLidPivot, 'rear_pack_lid_offset', { rot: [openAmount * 0.85, 0, 0] });
        const rearLidMesh = makeMesh('rear_pack_lid_cap', makeRoundedBox(L.packW * 1.02, 0.042 * S, L.packD * 1.02, 0.012 * S, 2, 2.4), matPlate);
        rearLidMesh.position.set(0, 0.016 * S, -L.packD * 0.38);
        rearLidOffset.add(rearLidMesh);

        for (const sgn of [1, -1]) {
            const compStrap = makeMesh(`rear_pack_strap_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.022 * S, L.packH * 0.82, 0.014 * S, 0.004 * S, 2, 2.2), matStrap);
            compStrap.position.set(sgn * L.packW * 0.32, packY, packZ - L.packD * 0.48);
            const compBuckle = makeMesh(`rear_pack_buckle_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.032 * S, 0.034 * S, 0.018 * S, 0.004 * S, 2, 2.2), matMetal);
            compBuckle.position.set(sgn * L.packW * 0.32, packY - L.packH * 0.14, packZ - L.packD * 0.50);
            vestBodyGroup.add(compStrap, compBuckle);
        }

        // Hydration hose routing over right shoulder (-X)
        const hydroHose = makeMesh('rear_hydration_hose', makeTaperedTube([
            [-L.packW * 0.28, packY + L.packH * 0.42, packZ + 0.01 * S],
            [-topSlice.rx * 0.72, L.vestYTop + 0.056 * S, topSlice.cz - 0.02 * S],
            [-topSlice.rx * 0.74, L.vestYTop - 0.02 * S, topSlice.cz + topSlice.rz * 0.88]
        ], 0.009 * S, 14, 6), matPlate);
        vestBodyGroup.add(hydroHose);

        addCollider({
            name: 'col_rear_pack', type: 'box', parentNode: vestBodyGroup,
            center: [0, packY, packZ], halfExtents: [L.packW * 0.52, L.packH * 0.52, L.packD * 0.55], layer: 'equipment'
        });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('belt_pouch_l', vestBodyGroup, [cumSlice.rx + 0.032 * S, L.cummerY, cumSlice.cz], [0, Math.PI * 0.5, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('shoulder_mount_r', vestBodyGroup, [-topSlice.rx * 0.70, L.vestYTop + 0.052 * S, topSlice.cz], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addCollider({
        name: 'col_vest_torso', type: 'box', parentNode: vestBodyGroup,
        center: [0, 0.28 * S, frontMid.cz],
        halfExtents: [L.chestRx + 0.055 * S, 0.24 * S, L.chestRz + 0.075 * S],
        layer: 'equipment'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {}
    });
}