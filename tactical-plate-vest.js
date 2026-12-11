// Asset: tactical_plate_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical SAPI plate carrier vest with articulated chest admin map flap, MOLLE mag placard,
// asymmetric comms/tourniquet cluster, optional side ballistic plates, and rear breacher pack.

export const meta = {
    id: 'tactical_plate_vest',
    name: 'Tactical Plate Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.36, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'tactical_armor', 'openable_admin_pouch'],
    sceneTags: ['tactical', 'vest', 'armor', 'plate_carrier', 'military', 'wearable'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'desert_coyote', 'urban_specops'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.9, max: 1.2, step: 0.05 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasRearPack: { type: 'boolean', group: 'structure', default: true },
        hasSidePlates: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Patrol',
            values: { colorway: 'ranger_olive', fitClearance: 1.0, openAmount: 0.0, hasRearPack: true, hasSidePlates: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Light Recon',
            values: { colorway: 'ranger_olive', fitClearance: 0.95, openAmount: 0.0, hasRearPack: false, hasSidePlates: false, nightMode: false, scale: 0.9 }
        },
        grand_max: {
            label: 'Heavy Breacher',
            values: { colorway: 'desert_coyote', fitClearance: 1.15, openAmount: 0.2, hasRearPack: true, hasSidePlates: true, nightMode: false, scale: 1.15 }
        },
        night_or_state: {
            label: 'Night Ops Active',
            values: { colorway: 'urban_specops', fitClearance: 1.05, openAmount: 0.8, hasRearPack: true, hasSidePlates: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Assault Slick',
            values: { colorway: 'desert_coyote', fitClearance: 1.0, openAmount: 0.6, hasRearPack: false, hasSidePlates: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['tactical_combat_helmet', 'nvg_tactical_goggles', 'tactical_assault_backpack', 'combat_utility_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, rand, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
        inferEquipmentRoleProfile, evalWearableClearance,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'desert_coyote', 'urban_specops'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.9, 1.2, 1.0);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasRearPack = options.hasRearPack !== undefined ? Boolean(options.hasRearPack) : true;
    const hasSidePlates = options.hasSidePlates !== undefined ? Boolean(options.hasSidePlates) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, openAmount, hasRearPack, hasSidePlates, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: {
            cordura: '#4E5A44',
            webbing: '#353E2F',
            plate: '#2E333B',
            pad: '#252A30',
            hardware: '#3A414A',
            leather: '#5A3A22',
            accent: '#00E5FF',
            patchBg: '#2A3125',
            patchInk: '#E2C285',
            callsign: 'OP-04'
        },
        desert_coyote: {
            cordura: '#A68B64',
            webbing: '#7E6747',
            plate: '#463E34',
            pad: '#363029',
            hardware: '#D4A24C',
            leather: '#6E4726',
            accent: '#FF9E2C',
            patchBg: '#463A2B',
            patchInk: '#FFF6E5',
            callsign: 'DUST-7'
        },
        urban_specops: {
            cordura: '#3A414A',
            webbing: '#262B32',
            plate: '#1E2329',
            pad: '#191D23',
            hardware: '#B8C4D0',
            leather: '#3E3632',
            accent: '#FF3B6B',
            patchBg: '#1D2228',
            patchInk: '#8FD3F4',
            callsign: 'NIGHT-1'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const cavityHalfW = Math.max(0.165, (clr.torsoHalfW || 0.18) * fitClearance) * S;
    const cavityHalfD = Math.max(0.112, ((clr.torsoDepth || 0.24) * 0.5) * fitClearance) * S;
    const plateW = Math.max(0.31 * S, cavityHalfW * 1.82);
    const plateH = 0.43 * S;
    const plateD = 0.044 * S;

    const L = strictLayout({
        S,
        cavityHalfW,
        cavityHalfD,
        plateW,
        plateH,
        plateD,
        frontZ: cavityHalfD + plateD * 0.5,
        backZ: -(cavityHalfD + plateD * 0.5),
        shoulderX: plateW * 0.35,
        shoulderTopY: plateH * 0.5 + Math.max(0.068 * S, (clr.shoulderBridgeY || 0.07) * 0.42 * S),
        cummerH: 0.145 * S,
        cummerY: -plateH * 0.18,
        cummerThick: 0.024 * S,
        pouchW: 0.086 * S,
        pouchH: 0.145 * S,
        pouchD: 0.046 * S,
        adminW: plateW * 0.58,
        adminH: 0.112 * S,
        adminD: 0.026 * S,
        adminFlapThick: 0.014 * S,
        adminY: plateH * 0.16,
        rearPackW: plateW * 0.78,
        rearPackH: plateH * 0.72,
        rearPackD: 0.086 * S,
        rStrap: 0.018 * S,
        rCord: 0.0045 * S,
        rAntenna: 0.005 * S,
        rStrobe: 0.016 * S,
        hasRearPack,
        hasSidePlates
    });

    const matCordura = makeMat('mat_vest_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_vest_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.72, metalness: 0.03, microKind: 'woven_basket'
    });
    const matPlate = makeMat('mat_vest_plate', 'cloth_accent', {
        color: pal.plate, roughness: 0.44, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matPad = makeMat('mat_vest_pad', 'secondary_trim', {
        color: pal.pad, roughness: 0.88, metalness: 0.01, microKind: 'cloth'
    });
    const matHardware = makeMat('mat_vest_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLeather = makeMat('mat_vest_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
    });
    const matGlass = makeMat('mat_vest_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
    });
    const matEmissive = makeMat('mat_vest_emissive', 'emissive_core', {
        color: pal.accent, roughness: 0.14, metalness: 0.10,
        emissive: pal.accent, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.accent, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('decal_morale_patch_mat', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.patchBg;
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = pal.patchInk;
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = pal.patchInk;
        ctx.beginPath();
        ctx.moveTo(w * 0.18, h * 0.62);
        ctx.lineTo(w * 0.26, h * 0.32);
        ctx.lineTo(w * 0.34, h * 0.62);
        ctx.closePath();
        ctx.fill();
        ctx.font = 'bold 44px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(pal.callsign, w * 0.63, h * 0.52, w * 0.54);
    }, { width: 256, height: 128, roughness: 0.82, metalness: 0.02 });

    const matHudDecal = makeCanvasDecal('decal_admin_hud_mat', (ctx, w, h) => {
        ctx.fillStyle = '#0D1821';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 4;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = 'rgba(143, 211, 244, 0.35)';
        ctx.lineWidth = 2;
        for (let i = 1; i < 4; i++) {
            ctx.beginPath();
            ctx.moveTo((w / 4) * i, 12);
            ctx.lineTo((w / 4) * i, h - 12);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(w * 0.36, h * 0.52, h * 0.24, 0, Math.PI * 2);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 24px monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('TAC-MAP', w * 0.56, h * 0.36, w * 0.36);
        ctx.fillText('GRID 42N', w * 0.56, h * 0.64, w * 0.36);
    }, {
        width: 256, height: 144, transparent: false, roughness: 0.22, metalness: 0.08,
        emissive: pal.accent, emissiveIntensity: nightMode ? 0.85 : 0.14,
        dayEmissive: pal.accent, dayEmissiveIntensity: 0.14,
        nightEmissive: pal.accent, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_vest_cordura) matByName.mat_vest_cordura.color.set(p.cordura);
        if (matByName.mat_vest_webbing) matByName.mat_vest_webbing.color.set(p.webbing);
        if (matByName.mat_vest_plate) matByName.mat_vest_plate.color.set(p.plate);
        if (matByName.mat_vest_pad) matByName.mat_vest_pad.color.set(p.pad);
        if (matByName.mat_vest_hardware) matByName.mat_vest_hardware.color.set(p.hardware);
        if (matByName.mat_vest_leather) matByName.mat_vest_leather.color.set(p.leather);
        if (matByName.mat_vest_emissive) {
            matByName.mat_vest_emissive.color.set(p.accent);
            setDayEmissive(matByName.mat_vest_emissive, p.accent, 0.22);
            setNightEmissive(matByName.mat_vest_emissive, p.accent, 1.55);
        }
        if (matByName.decal_admin_hud_mat) {
            setDayEmissive(matByName.decal_admin_hud_mat, p.accent, 0.14);
            setNightEmissive(matByName.decal_admin_hud_mat, p.accent, 0.85);
        }
    });

    // SAPI shooter's-cut contour (2D X/Y)
    const sapiContour = [
        [-L.plateW * 0.5, -L.plateH * 0.5],
        [L.plateW * 0.5, -L.plateH * 0.5],
        [L.plateW * 0.5, L.plateH * 0.18],
        [L.plateW * 0.28, L.plateH * 0.5],
        [-L.plateW * 0.28, L.plateH * 0.5],
        [-L.plateW * 0.5, L.plateH * 0.18]
    ];
    const plateBagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sapiContour, L.plateD, 0.012 * S, {
        axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
    }), 0.08);
    const plateInsertGeo = makeRoundedBox(L.plateW * 0.82, L.plateH * 0.84, 0.018 * S, 0.008 * S, 2, 2.3);

    // 1. Front & Back Ballistic Plate Carriers
    const frontPlate = markNamedPart(makeMesh('front_plate_bag', plateBagGeo, matCordura));
    frontPlate.position.set(0, 0, L.frontZ);
    const frontLiner = makeMesh('front_inner_pad', plateInsertGeo, matPad);
    frontLiner.position.set(0, 0, L.frontZ - L.plateD * 0.5 - 0.004 * S);
    const frontArmorCore = makeMesh('front_ballistic_plate', makeBeveledExtrude(sapiContour.map(([x, y]) => [x * 0.88, y * 0.88]), 0.014 * S, 0.005 * S, {
        axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }), matPlate);
    frontArmorCore.position.set(0, 0, L.frontZ + L.plateD * 0.5 + 0.002 * S);

    const backPlate = markNamedPart(makeMesh('back_plate_bag', plateBagGeo, matCordura));
    backPlate.position.set(0, 0, L.backZ);
    const backLiner = makeMesh('back_inner_pad', plateInsertGeo, matPad);
    backLiner.position.set(0, 0, L.backZ + L.plateD * 0.5 + 0.004 * S);
    animGroup.add(frontPlate, frontLiner, frontArmorCore, backPlate, backLiner);

    // MOLLE Webbing Strips (Front upper & Back rows)
    const molleFrontY = [L.plateH * 0.32, -L.plateH * 0.01, -L.plateH * 0.36];
    for (let i = 0; i < molleFrontY.length; i++) {
        const wRow = i === 0 ? L.plateW * 0.54 : L.plateW * 0.86;
        const strip = makeMesh(`front_molle_row_${i + 1}`, makeRoundedBox(wRow, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.4), matWebbing);
        strip.position.set(0, molleFrontY[i], L.frontZ + L.plateD * 0.5 + 0.010 * S);
        animGroup.add(strip);
    }
    const molleBackY = [L.plateH * 0.28, L.plateH * 0.08, -L.plateH * 0.12, -L.plateH * 0.32];
    for (let i = 0; i < molleBackY.length; i++) {
        const wRow = i === 0 ? L.plateW * 0.58 : L.plateW * 0.84;
        const strip = makeMesh(`back_molle_row_${i + 1}`, makeRoundedBox(wRow, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.4), matWebbing);
        strip.position.set(0, molleBackY[i], L.backZ - L.plateD * 0.5 - 0.006 * S);
        animGroup.add(strip);
    }

    // 2. Shoulder Straps, Padded Yokes, Cobra Buckles & D-Rings
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sx = sgn * L.shoulderX;
        const strapPts = [
            [sx * 0.92, L.plateH * 0.36, L.frontZ],
            [sx, L.plateH * 0.52, L.frontZ * 0.62],
            [sx * 1.02, L.shoulderTopY, 0],
            [sx, L.plateH * 0.52, L.backZ * 0.62],
            [sx * 0.92, L.plateH * 0.36, L.backZ]
        ];
        const strap = markNamedPart(makeMesh(`shoulder_strap_${tag}`, makeTaperedTube(strapPts, L.rStrap, 16, 8, {
            profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0]
        }), matWebbing));
        const pad = makeMesh(`shoulder_pad_${tag}`, makeRoundedBox(0.068 * S, 0.030 * S, L.cavityHalfD * 1.35, 0.012 * S, 2, 2.5), matCordura);
        pad.position.set(sx * 1.02, L.shoulderTopY + 0.006 * S, 0);
        const buckle = makeMesh(`shoulder_cobra_buckle_${tag}`, makeRoundedBox(0.052 * S, 0.046 * S, 0.020 * S, 0.006 * S, 2, 2.3), matHardware);
        buckle.position.set(sx * 0.96, L.plateH * 0.42, L.frontZ + 0.012 * S);
        buckle.rotation.x = -0.32;
        const dRing = makeMesh(`shoulder_dring_${tag}`, makeRoundedBox(0.034 * S, 0.026 * S, 0.010 * S, 0.004 * S, 2, 2.2), matHardware);
        dRing.position.set(sx * 0.94, L.plateH * 0.33, L.frontZ + 0.024 * S);
        animGroup.add(strap, pad, buckle, dRing);
    }

    // 3. Wrap-Around Side Cummerbunds, Quick-Release Tubes & Optional Side Ballistic Plates
    for (const [idx, sgn] of [1, -1].entries()) {
        const tag = idx === 0 ? 'l' : 'r';
        const sideX = sgn * (L.cavityHalfW + L.cummerThick * 0.5);
        const cummerLen = L.cavityHalfD * 2.0 + L.plateD * 0.7;
        const cummer = markNamedPart(makeMesh(`cummerbund_wing_${tag}`, makeRoundedBox(L.cummerThick, L.cummerH, cummerLen, 0.008 * S, 2, 2.4), matCordura));
        cummer.position.set(sideX, L.cummerY, 0);
        animGroup.add(cummer);

        // Side MOLLE rails
        for (const [rIdx, dy] of [-0.036 * S, 0.036 * S].entries()) {
            const rail = makeMesh(`cummerbund_molle_${tag}_${rIdx + 1}`, makeRoundedBox(0.010 * S, 0.020 * S, cummerLen * 0.84, 0.003 * S, 2, 2.3), matWebbing);
            rail.position.set(sideX + sgn * (L.cummerThick * 0.5 + 0.002 * S), L.cummerY + dy, 0);
            animGroup.add(rail);
        }

        // Front quick-release skeletonized buckle bridge
        const qrTube = makeMesh(`quick_release_tube_${tag}`, makeRoundedBox(0.026 * S, L.cummerH * 0.78, 0.026 * S, 0.007 * S, 2, 2.4), matHardware);
        qrTube.position.set(sgn * (L.plateW * 0.48), L.cummerY, L.frontZ - 0.004 * S);
        animGroup.add(qrTube);

        if (L.hasSidePlates) {
            const sidePouch = markNamedPart(makeMesh(`side_ballistic_pouch_${tag}`, makeRoundedBox(0.034 * S, L.cummerH * 0.92, 0.135 * S, 0.011 * S, 2, 2.4), matPlate));
            sidePouch.position.set(sideX + sgn * (L.cummerThick * 0.5 + 0.014 * S), L.cummerY, -0.01 * S);
            const sideStrap = makeMesh(`side_plate_strap_${tag}`, makeRoundedBox(0.040 * S, 0.022 * S, 0.056 * S, 0.005 * S, 2, 2.3), matWebbing);
            sideStrap.position.set(sideX + sgn * (L.cummerThick * 0.5 + 0.016 * S), L.cummerY + L.cummerH * 0.44, -0.01 * S);
            animGroup.add(sidePouch, sideStrap);
        }
    }

    // 4. Front Lower Triple Magazine Placard (3 pouches + mags + elastic retention bungees)
    const placardBase = markNamedPart(makeMesh('front_mag_placard', makeRoundedBox(L.plateW * 0.90, L.pouchH * 1.06, 0.018 * S, 0.007 * S, 2, 2.4), matWebbing));
    placardBase.position.set(0, -L.plateH * 0.20, L.frontZ + L.plateD * 0.5 + 0.012 * S);
    animGroup.add(placardBase);

    const magOffsets = [-L.pouchW * 1.06, 0, L.pouchW * 1.06];
    for (let i = 0; i < magOffsets.length; i++) {
        const mx = magOffsets[i];
        const my = -L.plateH * 0.21;
        const mz = L.frontZ + L.plateD * 0.5 + 0.036 * S;
        const tiltZ = (rand() - 0.5) * 0.04;

        const pouch = makeMesh(`mag_pouch_${i + 1}`, makeRoundedBox(L.pouchW, L.pouchH, L.pouchD, 0.012 * S, 2, 2.4), matCordura);
        pouch.position.set(mx, my, mz);
        pouch.rotation.z = tiltZ;

        const magBody = makeMesh(`rifle_mag_${i + 1}`, makeRoundedBox(L.pouchW * 0.72, L.pouchH * 0.46, L.pouchD * 0.68, 0.008 * S, 2, 2.2), matPlate);
        magBody.position.set(mx, my + L.pouchH * 0.48, mz - 0.002 * S);
        magBody.rotation.z = tiltZ;

        const pullTab = makeMesh(`mag_pull_tab_${i + 1}`, makeRoundedBox(L.pouchW * 0.42, 0.016 * S, 0.014 * S, 0.004 * S, 2, 2.3), matLeather);
        pullTab.position.set(mx, my + L.pouchH * 0.74, mz + 0.004 * S);
        pullTab.rotation.z = tiltZ;

        const bungee = makeMesh(`mag_bungee_${i + 1}`, makeTaperedTube([
            [mx - L.pouchW * 0.24, my + L.pouchH * 0.34, mz + L.pouchD * 0.46],
            [mx, my + L.pouchH * 0.74, mz + 0.004 * S],
            [mx + L.pouchW * 0.24, my + L.pouchH * 0.34, mz + L.pouchD * 0.46]
        ], L.rCord, 10, 6), matHardware);

        animGroup.add(pouch, magBody, pullTab, bungee);
    }

    // 5. Front Upper Hinged Admin Map / Tablet Pouch (Articulated via admin_flap_pivot)
    const adminBayZ = L.frontZ + L.plateD * 0.5 + L.adminD * 0.5 + 0.008 * S;
    const adminBay = markNamedPart(makeMesh('admin_pouch_bay', makeRecessedPanel(
        L.adminW, L.adminH, L.adminD, 0.014 * S, L.adminD * 0.55, 0.006 * S, { upAxis: '+z' }
    ), matCordura));
    adminBay.position.set(0, L.adminY, adminBayZ);
    animGroup.add(adminBay);

    const adminFlapPivot = markNamedPart(mountPivotAtLocal('admin_flap_pivot', animGroup, [0, L.adminY - L.adminH * 0.5, adminBayZ + L.adminD * 0.5 + 0.002 * S], {
        role: 'admin_flap',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 105] },
        defaultOpenRatio: openAmount
    }));
    const adminFlapOffset = makeOffsetGroup(adminFlapPivot, 'admin_flap_open_offset', {
        rot: [openAmount * (Math.PI * 0.48), 0, 0]
    });
    const adminFlapMesh = markNamedPart(makeMesh('admin_flap_panel', makeRoundedBox(
        L.adminW * 0.98, L.adminH * 0.98, L.adminFlapThick, 0.006 * S, 2, 2.3
    ), matWebbing));
    adminFlapMesh.position.set(0, L.adminH * 0.5, L.adminFlapThick * 0.5);
    const adminLatch = makeMesh('admin_flap_latch', makeRoundedBox(0.036 * S, 0.018 * S, 0.016 * S, 0.004 * S, 2, 2.3), matHardware);
    adminLatch.position.set(0, L.adminH * 0.98, L.adminFlapThick * 0.5);
    adminFlapOffset.add(adminFlapMesh, adminLatch);

    // Outer Morale Patch Decal (+Z) & Inner Tactical Map Screen Decal (-Z)
    mountSurfaceDecal('decal_morale_patch', adminFlapMesh, matPatchDecal, [L.adminW * 0.72, L.adminH * 0.56], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: adminFlapOffset
    });
    mountSurfaceDecal('decal_admin_hud', adminFlapMesh, matHudDecal, [L.adminW * 0.78, L.adminH * 0.68], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: adminFlapOffset
    });

    // 6. Hero Asymmetry: Left-Side Comms Radio + PTT Module | Right-Side Tourniquet + Chem-Light
    const radioX = L.plateW * 0.46;
    const radioY = L.plateH * 0.06;
    const radioZ = L.frontZ + L.plateD * 0.5 + 0.018 * S;
    const radioBody = markNamedPart(makeMesh('comms_radio_unit', makeRoundedBox(0.052 * S, 0.118 * S, 0.034 * S, 0.008 * S, 2, 2.3), matPlate));
    radioBody.position.set(radioX, radioY, radioZ);
    radioBody.rotation.z = -0.08;
    const radioAntenna = makeMesh('comms_whip_antenna', makeTaperedTube([
        [radioX + 0.014 * S, radioY + 0.056 * S, radioZ],
        [radioX + 0.032 * S, radioY + 0.155 * S, radioZ - 0.018 * S],
        [radioX + 0.044 * S, radioY + 0.235 * S, radioZ - 0.042 * S]
    ], [L.rAntenna, L.rAntenna * 0.55], 12, 6), matHardware);
    const pttBox = makeMesh('comms_ptt_module', makeRoundedBox(0.034 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.3), matPlate);
    pttBox.position.set(L.shoulderX * 0.88, L.plateH * 0.24, L.frontZ + L.plateD * 0.5 + 0.014 * S);
    const pttLed = makeMesh('comms_ptt_led', makeRoundedBox(0.010 * S, 0.010 * S, 0.008 * S, 0.003 * S, 2, 2.2), matEmissive, false);
    pttLed.position.set(L.shoulderX * 0.88, L.plateH * 0.255, L.frontZ + L.plateD * 0.5 + 0.022 * S);
    animGroup.add(radioBody, radioAntenna, pttBox, pttLed);

    // Right-side Tourniquet & Glowstick (Asymmetric counter-balance)
    const tqX = -L.plateW * 0.42;
    const tqY = L.plateH * 0.08;
    const tqZ = L.frontZ + L.plateD * 0.5 + 0.018 * S;
    const tqBody = markNamedPart(makeMesh('tourniquet_holder', makeRoundedBox(0.038 * S, 0.105 * S, 0.030 * S, 0.009 * S, 2, 2.4), matLeather));
    tqBody.position.set(tqX, tqY, tqZ);
    tqBody.rotation.z = 0.12;
    const tqRod = makeMesh('tourniquet_windlass', makeRoundedBox(0.012 * S, 0.095 * S, 0.012 * S, 0.004 * S, 2, 2.2), matHardware);
    tqRod.position.set(tqX - 0.004 * S, tqY + 0.006 * S, tqZ + 0.016 * S);
    tqRod.rotation.z = 0.12;
    const chemStick = makeMesh('tactical_chemlight', makeTaperedTube([
        [tqX + 0.028 * S, tqY - 0.048 * S, tqZ + 0.004 * S],
        [tqX + 0.032 * S, tqY + 0.048 * S, tqZ + 0.004 * S]
    ], 0.0065 * S, 8, 6), matEmissive, false);
    animGroup.add(tqBody, tqRod, chemStick);

    // 7. Back-3/4 & Top-Down Details: Rescue Drag Handle, IFF Strobe Core & Optional Rear Breacher Pack
    const dragHandle = markNamedPart(makeMesh('rear_drag_handle', makeTaperedTube([
        [-0.072 * S, L.plateH * 0.36, L.backZ - L.plateD * 0.45],
        [-0.046 * S, L.plateH * 0.44, L.backZ - L.plateD * 0.5 - 0.028 * S],
        [0.046 * S, L.plateH * 0.44, L.backZ - L.plateD * 0.5 - 0.028 * S],
        [0.072 * S, L.plateH * 0.36, L.backZ - L.plateD * 0.45]
    ], 0.011 * S, 12, 6, { profile: 'strap', aspect: 0.55 }), matWebbing));
    animGroup.add(dragHandle);

    // IFF Strobe Beacon (core_pivot energy core on upper-right back shoulder)
    const strobePos = [-L.shoulderX * 0.62, L.plateH * 0.38, L.backZ - L.plateD * 0.5 - 0.012 * S];
    const strobeBase = makeMesh('iff_strobe_housing', makeRoundedBox(0.042 * S, 0.052 * S, 0.022 * S, 0.007 * S, 2, 2.3), matPlate);
    strobeBase.position.set(strobePos[0], strobePos[1], strobePos[2]);
    const strobeDome = makeMesh('iff_strobe_dome', makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.011 * S, 2, 2.6), matGlass, false);
    strobeDome.position.set(strobePos[0], strobePos[1] + 0.004 * S, strobePos[2] - 0.012 * S);
    animGroup.add(strobeBase, strobeDome);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [strobePos[0], strobePos[1] + 0.004 * S, strobePos[2] - 0.010 * S], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    corePivot.add(makeMesh('iff_strobe_core', makeFaceted(new THREE.OctahedronGeometry(L.rStrobe * 0.55, 0)), matEmissive, false));

    if (L.hasRearPack) {
        const packZ = L.backZ - L.plateD * 0.5 - L.rearPackD * 0.5 - 0.004 * S;
        const packY = -0.045 * S;
        const rearPack = markNamedPart(makeMesh('rear_breacher_pack', makeRecessedPanel(
            L.rearPackW, L.rearPackH, L.rearPackD, 0.018 * S, L.rearPackD * 0.42, 0.012 * S, { upAxis: '-z' }
        ), matCordura));
        rearPack.position.set(0, packY, packZ);
        animGroup.add(rearPack);

        // Articulated Rear Pack Top Lid Flap (hinged at upper edge, swings outward toward -Z on +X)
        const rearFlapPivot = markNamedPart(mountPivotAtLocal('rear_flap_pivot', animGroup, [0, packY + L.rearPackH * 0.44, packZ - L.rearPackD * 0.46], {
            role: 'rear_pack_flap',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [0, 95] },
            defaultOpenRatio: openAmount
        }));
        const rearFlapOffset = makeOffsetGroup(rearFlapPivot, 'rear_flap_open_offset', {
            rot: [openAmount * (Math.PI * 0.36), 0, 0]
        });
        const rearFlapMesh = markNamedPart(makeMesh('rear_pack_flap_panel', makeRoundedBox(
            L.rearPackW * 0.94, L.rearPackH * 0.42, 0.018 * S, 0.007 * S, 2, 2.4
        ), matWebbing));
        rearFlapMesh.position.set(0, -L.rearPackH * 0.21, -0.009 * S);
        rearFlapOffset.add(rearFlapMesh);

        for (const [bIdx, sgn] of [1, -1].entries()) {
            const bTag = bIdx === 0 ? 'l' : 'r';
            const clip = makeMesh(`rear_pack_buckle_${bTag}`, makeRoundedBox(0.028 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.3), matHardware);
            clip.position.set(sgn * L.rearPackW * 0.28, -L.rearPackH * 0.40, -0.014 * S);
            rearFlapOffset.add(clip);
        }
    }

    // 8. Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('slot_1', animGroup, [radioX, radioY + 0.06 * S, radioZ], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('slot_2', animGroup, [0, 0, L.backZ - L.plateD * 0.5 - (L.hasRearPack ? L.rearPackD : 0.01 * S)], [0, Math.PI, 0], { accepts: ['backpack', 'ammo_quiver', 'prop_small'] });

    addCollider({
        name: 'col_front_plate', type: 'box', parentNode: animGroup,
        center: [0, -0.02 * S, L.frontZ + 0.02 * S],
        halfExtents: [L.plateW * 0.56, L.plateH * 0.52, L.plateD * 0.5 + 0.035 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_back_plate', type: 'box', parentNode: animGroup,
        center: [0, -0.02 * S, L.backZ - (L.hasRearPack ? L.rearPackD * 0.5 : 0)],
        halfExtents: [L.plateW * 0.54, L.plateH * 0.52, L.plateD * 0.5 + (L.hasRearPack ? L.rearPackD * 0.55 : 0.015 * S)],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_shoulders', type: 'box', parentNode: animGroup,
        center: [0, L.shoulderTopY, 0],
        halfExtents: [L.shoulderX + 0.045 * S, 0.035 * S, L.cavityHalfD + 0.02 * S],
        layer: 'equipment'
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