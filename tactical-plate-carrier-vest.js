// Asset: tactical_plate_carrier_vest | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Tactical SAPI plate carrier vest with articulated chest admin flap, modular MOLLE mag cells,
// asymmetric PRC radio/PTT comms rig, IFAK utility pouch, and rear hydration assault pack.

export const meta = {
    id: 'tactical_plate_carrier_vest',
    name: 'Tactical Plate Carrier Vest',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'openable_admin_pouch', 'modular_molle'],
    sceneTags: ['tactical', 'vest', 'plate_carrier', 'armor', 'wearable', 'military'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_olive', options: ['ranger_olive', 'coyote_tan', 'night_ops'] },
        fitClearance: { type: 'number', group: 'proportion', default: 1.04, min: 0.96, max: 1.18, step: 0.04 },
        pouchCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 4, step: 1 },
        hasRadioRig: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ranger Field Rig', values: { colorway: 'ranger_olive', fitClearance: 1.04, pouchCount: 3, hasRadioRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Low-Profile', values: { colorway: 'coyote_tan', fitClearance: 0.96, pouchCount: 2, hasRadioRig: false, openAmount: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Breacher', values: { colorway: 'coyote_tan', fitClearance: 1.16, pouchCount: 4, hasRadioRig: true, openAmount: 0.2, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Ops Comms', values: { colorway: 'night_ops', fitClearance: 1.08, pouchCount: 3, hasRadioRig: true, openAmount: 0.6, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Slick Carrier Open', values: { colorway: 'night_ops', fitClearance: 1.04, pouchCount: 2, hasRadioRig: false, openAmount: 0.8, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['tactical_combat_helmet', 'tactical_nvg_goggles', 'tactical_assault_pack', 'tactical_carbine_rifle'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_olive', 'coyote_tan', 'night_ops'], 'ranger_olive');
    const fitClearance = clamp(options.fitClearance, 0.96, 1.18, 1.04);
    const pouchCount = clampInt(options.pouchCount, 2, 4, 3);
    const hasRadioRig = options.hasRadioRig !== undefined ? Boolean(options.hasRadioRig) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, pouchCount, hasRadioRig, openAmount, nightMode, scale: S });

    const PALETTES = {
        ranger_olive: { cordura: '#465642', webbing: '#2E382C', liner: '#262B27', polymer: '#2B3036', metal: '#56606B', accent: '#D4A24C', mag: '#3A3E44', glow: '#52FF86' },
        coyote_tan: { cordura: '#9E8462', webbing: '#6D5940', liner: '#3B332A', polymer: '#36322C', metal: '#5E584F', accent: '#C98A3A', mag: '#353330', glow: '#FF9E2C' },
        night_ops: { cordura: '#2D333C', webbing: '#1E232A', liner: '#1A1E24', polymer: '#3A424E', metal: '#7D8998', accent: '#C93B4B', mag: '#242930', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_olive;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags, hostRoleTrack: 'scifi_trooper' });
    const clr = evalWearableClearance('backpack', {
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth,
        pauldronsTier: roleProfile.recommendedPauldronsTier
    });

    const cavityHalfW = clamp(clr.torsoHalfW || 0.185, 0.16, 0.24, 0.185) * S * fitClearance;
    const cavityHalfD = clamp((clr.torsoDepth || 0.23) * 0.5, 0.105, 0.155, 0.122) * S * fitClearance;
    const plateThick = 0.036 * S;
    const plateH = 0.365 * S;
    const plateW = Math.min(0.30 * S, cavityHalfW * 1.48);
    const frontZ = cavityHalfD + plateThick * 0.5;
    const backZ = -(cavityHalfD + plateThick * 0.5);
    const frontOuterZ = frontZ + plateThick * 0.5;
    const backOuterZ = -backZ + plateThick * 0.5;
    const shoulderX = Math.max(0.092 * S, plateW * 0.36);
    const shoulderTopY = plateH * 0.5 + 0.068 * S;
    const cummerY = -0.055 * S;
    const cummerH = 0.115 * S;
    const adminY = 0.072 * S;
    const adminW = plateW * 0.66;
    const adminH = 0.095 * S;
    const adminD = 0.032 * S;
    const magRowY = -0.088 * S;
    const magH = 0.122 * S;
    const magD = 0.042 * S;
    const rearPackY = -0.012 * S;
    const rearPackW = plateW * 0.78;
    const rearPackH = 0.245 * S;
    const rearPackD = 0.068 * S;

    const L = strictLayout({
        S,
        cavityHalfW,
        cavityHalfD,
        plateThick,
        plateH,
        plateW,
        frontZ,
        backZ,
        frontOuterZ,
        backOuterZ,
        shoulderX,
        shoulderTopY,
        cummerY,
        cummerH,
        adminY,
        adminW,
        adminH,
        adminD,
        magRowY,
        magH,
        magD,
        rearPackY,
        rearPackW,
        rearPackH,
        rearPackD,
        pouchCount,
        hasRadioRig
    });

    const matCordura = makeMat('mat_vest_cordura', 'primary_surface', {
        color: pal.cordura, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'subtle'
    });
    const matWebbing = makeMat('mat_vest_webbing', 'secondary_trim', {
        color: pal.webbing, roughness: 0.74, metalness: 0.03, microKind: 'woven_basket'
    });
    const matLiner = makeMat('mat_vest_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
    });
    const matPolymer = makeMat('mat_vest_polymer', 'secondary_trim', {
        color: pal.polymer, roughness: 0.44, metalness: 0.08, microKind: 'knurled_grip'
    });
    const matMetal = makeMat('mat_vest_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matMag = makeMat('mat_vest_mag', 'secondary_trim', {
        color: pal.mag, roughness: 0.42, metalness: 0.18
    });
    const matAccent = makeMat('mat_vest_accent', 'cloth_accent', {
        color: pal.accent, roughness: 0.62, metalness: 0.05
    });
    const matGlass = makeMat('mat_vest_strobe_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.12, metalness: 0.15, transparent: true, opacity: 0.62, depthWrite: false
    });
    const matGlow = makeMat('mat_vest_glow', 'emissive_core', {
        color: pal.glow, roughness: 0.16, metalness: 0.05,
        emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.22,
        dayEmissive: pal.glow, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.glow, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPatchDecal = makeCanvasDecal('mat_vest_morale_patch', (ctx, w, h) => {
        ctx.fillStyle = '#24292E';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.accent;
        ctx.lineWidth = 8;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.accent;
        ctx.beginPath();
        ctx.moveTo(28, h * 0.66);
        ctx.lineTo(54, h * 0.30);
        ctx.lineTo(80, h * 0.66);
        ctx.lineTo(68, h * 0.66);
        ctx.lineTo(54, h * 0.46);
        ctx.lineTo(40, h * 0.66);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#EEF5FB';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText('OP-07', 96, h * 0.40, w - 114);
        ctx.fillStyle = pal.accent;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('O+ POS', 96, h * 0.72, w - 114);
    }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02, transparent: false });

    const matIfakDecal = makeCanvasDecal('mat_vest_ifak_patch', (ctx, w, h) => {
        ctx.fillStyle = '#23272B';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#C93B4B';
        ctx.fillRect(w * 0.41, h * 0.22, w * 0.18, h * 0.56);
        ctx.fillRect(w * 0.22, h * 0.41, w * 0.56, h * 0.18);
    }, { width: 128, height: 128, roughness: 0.74, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_olive;
        if (matByName.mat_vest_cordura) matByName.mat_vest_cordura.color.set(p.cordura);
        if (matByName.mat_vest_webbing) matByName.mat_vest_webbing.color.set(p.webbing);
        if (matByName.mat_vest_liner) matByName.mat_vest_liner.color.set(p.liner);
        if (matByName.mat_vest_polymer) matByName.mat_vest_polymer.color.set(p.polymer);
        if (matByName.mat_vest_metal) matByName.mat_vest_metal.color.set(p.metal);
        if (matByName.mat_vest_mag) matByName.mat_vest_mag.color.set(p.mag);
        if (matByName.mat_vest_accent) matByName.mat_vest_accent.color.set(p.accent);
        if (matByName.mat_vest_glow) {
            matByName.mat_vest_glow.color.set(p.glow);
            setDayEmissive(matByName.mat_vest_glow, p.glow, 0.22);
            setNightEmissive(matByName.mat_vest_glow, p.glow, 1.55);
        }
    });

    // Primary: Shooter-cut SAPI front & rear ballistic plate bags
    const halfPW = L.plateW * 0.5;
    const halfPH = L.plateH * 0.5;
    const sapiProfile = [
        [-halfPW * 0.58, halfPH],
        [halfPW * 0.58, halfPH],
        [halfPW, halfPH * 0.46],
        [halfPW, -halfPH],
        [-halfPW, -halfPH],
        [-halfPW, halfPH * 0.46]
    ];
    const plateGeo = makeBeveledExtrude(sapiProfile, L.plateThick, 0.008 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    });

    const frontPlate = markNamedPart(makeMesh('vest_front_plate_bag', plateGeo, matCordura));
    frontPlate.position.set(0, 0, L.frontZ);
    const backPlate = markNamedPart(makeMesh('vest_back_plate_bag', plateGeo, matCordura));
    backPlate.position.set(0, 0, L.backZ);
    animGroup.add(frontPlate, backPlate);

    // Breathable inner comfort liners (stepped inward to avoid Z-fighting)
    const linerW = L.plateW * 0.78;
    const linerH = L.plateH * 0.76;
    const linerT = 0.014 * S;
    const frontLiner = makeMesh('vest_front_liner', makeRoundedBox(linerW, linerH, linerT, 0.006 * S, 2, 2.3), matLiner);
    frontLiner.position.set(0, -0.012 * S, L.frontZ - L.plateThick * 0.5 - linerT * 0.35);
    const backLiner = makeMesh('vest_back_liner', makeRoundedBox(linerW, linerH, linerT, 0.006 * S, 2, 2.3), matLiner);
    backLiner.position.set(0, -0.012 * S, L.backZ + L.plateThick * 0.5 + linerT * 0.35);
    animGroup.add(frontLiner, backLiner);

    // Front lower velcro cummerbund flap
    const frontFlap = makeMesh('vest_front_velcro_flap', makeRoundedBox(L.plateW * 0.92, L.cummerH * 1.04, 0.016 * S, 0.006 * S, 2, 2.4), matCordura);
    frontFlap.position.set(0, L.cummerY, L.frontOuterZ + 0.006 * S);
    animGroup.add(frontFlap);

    // PALS / MOLLE horizontal webbing rows (front & back)
    const webbingH = 0.020 * S;
    const webbingD = 0.008 * S;
    for (const rowY of [0.138 * S, -0.010 * S]) {
        const stripW = rowY > 0 ? L.plateW * 0.54 : L.plateW * 0.86;
        const fStrip = makeMesh(`molle_front_row_${rowY > 0 ? 'top' : 'mid'}`, makeRoundedBox(stripW, webbingH, webbingD, 0.003 * S, 2, 2.2), matWebbing);
        fStrip.position.set(0, rowY, L.frontOuterZ + webbingD * 0.45);
        animGroup.add(fStrip);
    }
    for (const [idx, rowY] of [0.125 * S, 0.055 * S, -0.015 * S, -0.085 * S, -0.145 * S].entries()) {
        const stripW = idx === 0 ? L.plateW * 0.56 : L.plateW * 0.86;
        const bStrip = makeMesh(`molle_back_row_${idx + 1}`, makeRoundedBox(stripW, webbingH, webbingD, 0.003 * S, 2, 2.2), matWebbing);
        bStrip.position.set(0, rowY, -L.backOuterZ - webbingD * 0.45);
        animGroup.add(bStrip);
    }

    // Sculpted over-shoulder straps, padded sleeves & quick-release buckles
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const sx = sgn * L.shoulderX;
        const strapPts = [
            [sx * 0.86, L.plateH * 0.44, L.frontZ],
            [sx * 0.94, L.plateH * 0.5 + 0.036 * S, L.frontZ * 0.72],
            [sx, L.shoulderTopY, 0.01 * S],
            [sx * 0.96, L.plateH * 0.5 + 0.038 * S, L.backZ * 0.72],
            [sx * 0.86, L.plateH * 0.44, L.backZ]
        ];
        const strapMesh = markNamedPart(makeMesh(
            `vest_shoulder_strap_${side}`,
            makeTaperedTube(strapPts, 0.026 * S, 16, 8, { profile: 'strap', aspect: 0.34, widthHint: [1, 0, 0] }),
            matWebbing
        ));
        const padPts = [
            [sx * 0.95, L.plateH * 0.5 + 0.044 * S, L.frontZ * 0.56],
            [sx, L.shoulderTopY + 0.008 * S, 0.0],
            [sx * 0.95, L.plateH * 0.5 + 0.044 * S, L.backZ * 0.56]
        ];
        const padMesh = makeMesh(
            `vest_shoulder_pad_${side}`,
            makeTaperedTube(padPts, 0.036 * S, 12, 8, { profile: 'strap', aspect: 0.42, widthHint: [1, 0, 0] }),
            matCordura
        );
        const buckle = makeMesh(
            `vest_shoulder_buckle_${side}`,
            makeRoundedBox(0.046 * S, 0.034 * S, 0.020 * S, 0.005 * S, 2, 2.3),
            matPolymer
        );
        buckle.position.set(sx * 0.90, L.plateH * 0.48, L.frontZ + 0.012 * S);
        buckle.rotation.x = -0.35;

        const bucklePin = makeMesh(
            `vest_shoulder_pin_${side}`,
            makeRoundedBox(0.032 * S, 0.010 * S, 0.024 * S, 0.003 * S, 2, 2.2),
            matMetal
        );
        bucklePin.position.set(sx * 0.90, L.plateH * 0.48, L.frontZ + 0.014 * S);
        bucklePin.rotation.x = -0.35;

        animGroup.add(strapMesh, padMesh, buckle, bucklePin);
    }

    // Asymmetric tactical D-ring carabiner on front-right (-X) shoulder strap
    const dRing = makeMesh('vest_shoulder_dring_r', new THREE.TorusGeometry(0.018 * S, 0.0045 * S, 8, 16), matMetal);
    dRing.position.set(-L.shoulderX * 0.88, L.plateH * 0.36, L.frontOuterZ + 0.012 * S);
    animGroup.add(dRing);

    // Wraparound MOLLE cummerbunds (left +X & right -X) + front quick-release tubes
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const sideX = sgn * (L.cavityHalfW + 0.014 * S);
        const cummerPts = [
            [sgn * (L.plateW * 0.44), L.cummerY, L.frontZ + 0.006 * S],
            [sideX, L.cummerY, L.cavityHalfD * 0.58],
            [sideX + sgn * 0.006 * S, L.cummerY, 0.0],
            [sideX, L.cummerY, -L.cavityHalfD * 0.58],
            [sgn * (L.plateW * 0.44), L.cummerY, L.backZ - 0.006 * S]
        ];
        const cummerBand = markNamedPart(makeMesh(
            `vest_cummerbund_${side}`,
            makeTaperedTube(cummerPts, L.cummerH * 0.5, 16, 8, { profile: 'strap', aspect: 0.24, widthHint: [0, 1, 0] }),
            matCordura
        ));
        animGroup.add(cummerBand);

        for (const railDy of [-0.028 * S, 0.028 * S]) {
            const railPts = cummerPts.map(([x, y, z]) => [x + sgn * 0.011 * S, y + railDy, z]);
            const railMesh = makeMesh(
                `vest_cummer_molle_${side}_${railDy > 0 ? 'top' : 'bot'}`,
                makeTaperedTube(railPts, 0.011 * S, 14, 6, { profile: 'strap', aspect: 0.32, widthHint: [0, 1, 0] }),
                matWebbing
            );
            animGroup.add(railMesh);
        }

        const qrTube = makeMesh(
            `vest_qr_tube_${side}`,
            makeRoundedBox(0.022 * S, L.cummerH * 0.82, 0.024 * S, 0.006 * S, 2, 2.3),
            matPolymer
        );
        qrTube.position.set(sgn * (L.plateW * 0.47), L.cummerY, L.frontOuterZ + 0.008 * S);
        const qrPull = makeMesh(
            `vest_qr_pull_${side}`,
            makeRoundedBox(0.014 * S, 0.022 * S, 0.012 * S, 0.004 * S, 2, 2.2),
            matAccent
        );
        qrPull.position.set(sgn * (L.plateW * 0.47), L.cummerY + L.cummerH * 0.46, L.frontOuterZ + 0.014 * S);
        animGroup.add(qrTube, qrPull);
    }

    // Secondary: Modular front magazine pouches (structure knob: pouchCount 2..4)
    const totalMagSpan = L.plateW * 0.90;
    const cellGap = 0.010 * S;
    const cellW = (totalMagSpan - cellGap * (L.pouchCount - 1)) / L.pouchCount;
    for (let i = 0; i < L.pouchCount; i++) {
        const cx = -totalMagSpan * 0.5 + cellW * 0.5 + i * (cellW + cellGap);
        const pZ = L.frontOuterZ + 0.014 * S + L.magD * 0.5;
        const pouchMesh = markNamedPart(makeMesh(
            `mag_pouch_${i + 1}`,
            makeRoundedBox(cellW, L.magH, L.magD, 0.008 * S, 2, 2.4),
            matCordura
        ));
        pouchMesh.position.set(cx, L.magRowY, pZ);

        const magInsert = makeMesh(
            `mag_insert_${i + 1}`,
            makeRoundedBox(cellW * 0.76, L.magH * 0.42, L.magD * 0.66, 0.005 * S, 2, 2.2),
            matMag
        );
        magInsert.position.set(cx, L.magRowY + L.magH * 0.46, pZ - 0.002 * S);

        const cordPts = [
            [cx - cellW * 0.24, L.magRowY + L.magH * 0.34, pZ + L.magD * 0.50],
            [cx, L.magRowY + L.magH * 0.72, pZ + L.magD * 0.06],
            [cx + cellW * 0.24, L.magRowY + L.magH * 0.34, pZ - L.magD * 0.32]
        ];
        const cordMesh = makeMesh(`mag_bungee_${i + 1}`, makeTaperedTube(cordPts, 0.0045 * S, 10, 6), matWebbing);

        const pullTab = makeMesh(
            `mag_pull_tab_${i + 1}`,
            makeRoundedBox(0.018 * S, 0.014 * S, 0.010 * S, 0.003 * S, 2, 2.2),
            matPolymer
        );
        pullTab.position.set(cx, L.magRowY + L.magH * 0.72, pZ + 0.004 * S);

        animGroup.add(pouchMesh, magInsert, cordMesh, pullTab);
    }

    // Secondary: Articulated chest admin pouch (recessed bay + hinged lid_pivot)
    const adminBody = markNamedPart(makeMesh(
        'chest_admin_body',
        makeRecessedPanel(L.adminW, L.adminH, L.adminD, 0.012 * S, 0.018 * S, 0.005 * S, { upAxis: '+z' }),
        matCordura
    ));
    adminBody.position.set(0, L.adminY, L.frontOuterZ + L.adminD * 0.5 + 0.004 * S);
    animGroup.add(adminBody);

    const mapInsert = makeMesh(
        'chest_admin_notepad',
        makeRoundedBox(L.adminW * 0.70, L.adminH * 0.62, 0.008 * S, 0.002 * S, 2, 2.2),
        matAccent
    );
    mapInsert.position.set(0, L.adminY - 0.004 * S, L.frontOuterZ + 0.018 * S);
    animGroup.add(mapInsert);

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.adminY + L.adminH * 0.5 - 0.004 * S, L.frontOuterZ + 0.008 * S], {
        role: 'admin_pouch_lid',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-110, 0] },
        defaultOpenRatio: openAmount
    }));
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });
    const lidTopHinge = makeMesh(
        'admin_lid_top',
        makeRoundedBox(L.adminW * 0.96, 0.012 * S, L.adminD + 0.012 * S, 0.004 * S, 2, 2.3),
        matWebbing
    );
    lidTopHinge.position.set(0, 0.004 * S, (L.adminD + 0.008 * S) * 0.5);
    const lidFlap = markNamedPart(makeMesh(
        'admin_lid_flap',
        makeRoundedBox(L.adminW * 0.96, L.adminH * 0.88, 0.012 * S, 0.004 * S, 2, 2.3),
        matCordura
    ));
    lidFlap.position.set(0, -L.adminH * 0.42, L.adminD + 0.008 * S);
    const lidTab = makeMesh(
        'admin_lid_tab',
        makeRoundedBox(0.032 * S, 0.016 * S, 0.008 * S, 0.003 * S, 2, 2.2),
        matPolymer
    );
    lidTab.position.set(0, -L.adminH * 0.88, L.adminD + 0.010 * S);
    lidOpenOffset.add(lidTopHinge, lidFlap, lidTab);

    mountSurfaceDecal('admin_morale_patch_decal', lidFlap, matPatchDecal, [L.adminW * 0.68, L.adminH * 0.56], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: lidOpenOffset
    });

    // Rear reinforced rescue drag handle (always present for strong back_34 silhouette)
    const dragPts = [
        [-0.068 * S, L.plateH * 0.34, -L.backOuterZ - 0.006 * S],
        [-0.042 * S, L.plateH * 0.43, -L.backOuterZ - 0.024 * S],
        [0.042 * S, L.plateH * 0.43, -L.backOuterZ - 0.024 * S],
        [0.068 * S, L.plateH * 0.34, -L.backOuterZ - 0.006 * S]
    ];
    const dragHandle = markNamedPart(makeMesh(
        'vest_rear_drag_handle',
        makeTaperedTube(dragPts, 0.014 * S, 12, 6, { profile: 'strap', aspect: 0.45, widthHint: [0, 1, 0] }),
        matWebbing
    ));
    animGroup.add(dragHandle);

    // Secondary/Tertiary: Asymmetric tactical comms radio, IFAK utility pouch & rear assault pack
    if (L.hasRadioRig) {
        // Left (+X) side cummerbund PRC tactical radio + whip antenna + chest PTT
        const radioX = L.cavityHalfW + 0.042 * S;
        const radioY = L.cummerY + 0.038 * S;
        const radioZ = 0.024 * S;
        const radioPouch = markNamedPart(makeMesh(
            'comms_radio_pouch',
            makeRoundedBox(0.056 * S, 0.135 * S, 0.072 * S, 0.010 * S, 2, 2.4),
            matCordura
        ));
        radioPouch.position.set(radioX, radioY - 0.018 * S, radioZ);

        const radioBody = markNamedPart(makeMesh(
            'comms_radio_unit',
            makeRoundedBox(0.044 * S, 0.165 * S, 0.058 * S, 0.007 * S, 2, 2.3),
            matPolymer
        ));
        radioBody.position.set(radioX, radioY + 0.015 * S, radioZ);

        const rKnob = 0.009 * S;
        const knobGeo = makeLatheProfile([
            [0, 0], [rKnob, 0], [rKnob, 0.014 * S], [rKnob * 0.8, 0.018 * S], [0, 0.018 * S]
        ], 10);
        const knobFront = makeMesh('comms_radio_knob_1', knobGeo, matMetal);
        knobFront.position.set(radioX, radioY + 0.096 * S, radioZ + 0.014 * S);
        const knobRear = makeMesh('comms_radio_knob_2', knobGeo, matMetal);
        knobRear.position.set(radioX, radioY + 0.096 * S, radioZ - 0.012 * S);

        const antPts = [
            [radioX, radioY + 0.096 * S, radioZ + 0.002 * S],
            [radioX + 0.010 * S, radioY + 0.21 * S, radioZ - 0.018 * S],
            [radioX + 0.016 * S, radioY + 0.34 * S, radioZ - 0.055 * S]
        ];
        const antMesh = markNamedPart(makeMesh(
            'comms_whip_antenna',
            makeTaperedTube(antPts, [0.007 * S, 0.004 * S, 0.0025 * S], 12, 6),
            matPolymer
        ));

        // Chest PTT switch on front-left (+X) shoulder strap + coiled cable
        const pttX = L.shoulderX * 0.88;
        const pttY = L.plateH * 0.34;
        const pttZ = L.frontOuterZ + 0.018 * S;
        const pttBox = markNamedPart(makeMesh(
            'comms_ptt_module',
            makeRoundedBox(0.036 * S, 0.048 * S, 0.022 * S, 0.006 * S, 2, 2.3),
            matPolymer
        ));
        pttBox.position.set(pttX, pttY, pttZ);

        const pttButton = makeMesh(
            'comms_ptt_button',
            makeRoundedBox(0.020 * S, 0.024 * S, 0.008 * S, 0.003 * S, 2, 2.2),
            matMetal
        );
        pttButton.position.set(pttX, pttY - 0.004 * S, pttZ + 0.011 * S);

        const pttLed = makeMesh(
            'comms_ptt_led',
            makeRoundedBox(0.008 * S, 0.006 * S, 0.006 * S, 0.002 * S, 2, 2.2),
            matGlow,
            false
        );
        pttLed.position.set(pttX + 0.008 * S, pttY + 0.015 * S, pttZ + 0.010 * S);

        const cablePts = [
            [pttX + 0.014 * S, pttY - 0.020 * S, pttZ],
            [L.cavityHalfW + 0.028 * S, pttY - 0.068 * S, L.frontZ * 0.85],
            [radioX + 0.008 * S, radioY + 0.088 * S, radioZ + 0.022 * S]
        ];
        const cableMesh = makeMesh('comms_ptt_cable', makeTaperedTube(cablePts, 0.004 * S, 12, 6), matPolymer);

        animGroup.add(radioPouch, radioBody, knobFront, knobRear, antMesh, pttBox, pttButton, pttLed, cableMesh);

        // Right (-X) side cummerbund IFAK medical pouch + glowing chem-light
        const ifakX = -(L.cavityHalfW + 0.046 * S);
        const ifakY = L.cummerY + 0.006 * S;
        const ifakZ = -0.010 * S;
        const ifakMesh = markNamedPart(makeMesh(
            'side_ifak_pouch',
            makeRoundedBox(0.062 * S, 0.122 * S, 0.092 * S, 0.012 * S, 2, 2.4),
            matCordura
        ));
        ifakMesh.position.set(ifakX, ifakY, ifakZ);
        animGroup.add(ifakMesh);

        mountSurfaceDecal('ifak_cross_decal', ifakMesh, matIfakDecal, [0.046 * S, 0.046 * S], {
            face: '-x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const rChem = 0.0075 * S;
        const chemGeo = makeLatheProfile([
            [0, 0], [rChem, 0], [rChem, 0.095 * S], [rChem * 0.72, 0.105 * S], [0, 0.105 * S]
        ], 10);
        const chemStick = makeMesh('tactical_chemlight', chemGeo, matGlow, false);
        chemStick.position.set(ifakX - 0.004 * S, ifakY - 0.050 * S, ifakZ + 0.054 * S);
        const chemCap = makeMesh('tactical_chemlight_cap', makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.2), matPolymer);
        chemCap.position.set(ifakX - 0.004 * S, ifakY + 0.052 * S, ifakZ + 0.054 * S);
        animGroup.add(chemStick, chemCap);

        // Rear hydration / assault pack + articulated rear_flap_pivot + IFF strobe beacon
        const rearPackBody = markNamedPart(makeMesh(
            'rear_hydration_pack',
            makeRoundedBox(L.rearPackW, L.rearPackH, L.rearPackD, 0.014 * S, 2, 2.4),
            matCordura
        ));
        rearPackBody.position.set(0, L.rearPackY, -L.backOuterZ - L.rearPackD * 0.5 - 0.004 * S);
        animGroup.add(rearPackBody);

        const rearFlapPivot = markNamedPart(mountPivotAtLocal('rear_flap_pivot', animGroup, [0, L.rearPackY + L.rearPackH * 0.5 - 0.006 * S, -L.backOuterZ - 0.010 * S], {
            role: 'rear_pack_lid',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['x'],
            limitsDeg: { x: [0, 110] },
            defaultOpenRatio: openAmount
        }));
        const rearFlapOffset = makeOffsetGroup(rearFlapPivot, 'rear_flap_offset', { rot: [openAmount * 1.25, 0, 0] });
        const rearLidTop = makeMesh(
            'rear_pack_lid_top',
            makeRoundedBox(L.rearPackW * 0.96, 0.014 * S, L.rearPackD + 0.010 * S, 0.005 * S, 2, 2.3),
            matWebbing
        );
        rearLidTop.position.set(0, 0.005 * S, -(L.rearPackD + 0.006 * S) * 0.5);
        const rearLidFront = makeMesh(
            'rear_pack_lid_flap',
            makeRoundedBox(L.rearPackW * 0.94, 0.072 * S, 0.014 * S, 0.005 * S, 2, 2.3),
            matCordura
        );
        rearLidFront.position.set(0, -0.032 * S, -L.rearPackD - 0.006 * S);
        const rearBuckle = makeMesh(
            'rear_pack_buckle',
            makeRoundedBox(0.032 * S, 0.028 * S, 0.014 * S, 0.004 * S, 2, 2.2),
            matPolymer
        );
        rearBuckle.position.set(0, -0.066 * S, -L.rearPackD - 0.010 * S);
        rearFlapOffset.add(rearLidTop, rearLidFront, rearBuckle);

        // Rear shoulder IFF strobe beacon (glass dome + glowing emitter)
        const strobeBase = makeMesh(
            'rear_iff_strobe_base',
            makeRoundedBox(0.036 * S, 0.044 * S, 0.016 * S, 0.005 * S, 2, 2.3),
            matPolymer
        );
        strobeBase.position.set(-L.plateW * 0.24, L.plateH * 0.34, -L.backOuterZ - 0.012 * S);
        const rBeacon = 0.011 * S;
        const strobeCore = makeMesh('rear_iff_strobe_core', new THREE.SphereGeometry(rBeacon * 0.65, 10, 8), matGlow, false);
        strobeCore.position.set(-L.plateW * 0.24, L.plateH * 0.34, -L.backOuterZ - 0.022 * S);
        const strobeDome = makeMesh('rear_iff_strobe_dome', new THREE.SphereGeometry(rBeacon, 12, 8), matGlass, false);
        strobeDome.position.set(-L.plateW * 0.24, L.plateH * 0.34, -L.backOuterZ - 0.022 * S);
        animGroup.add(strobeBase, strobeCore, strobeDome);
    }

    // Standard blind-plug sockets
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addSocket('chest_pouch_slot', animGroup, [0, L.adminY, L.frontOuterZ + L.adminD + 0.015 * S], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addSocket('back_pack_slot', animGroup, [0, L.rearPackY, -L.backOuterZ - (L.hasRadioRig ? L.rearPackD : 0.01 * S)], [0, Math.PI, 0], { accepts: ['backpack', 'ammo_quiver'] });

    // Analytical physics colliders (front plate, rear plate, shoulder yoke)
    addCollider({
        name: 'col_vest_front',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.01 * S, L.frontZ + 0.022 * S],
        halfExtents: [L.plateW * 0.54, L.plateH * 0.52, 0.048 * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_vest_back',
        type: 'box',
        parentNode: animGroup,
        center: [0, -0.01 * S, L.backZ - (L.hasRadioRig ? L.rearPackD * 0.45 : 0.01 * S)],
        halfExtents: [L.plateW * 0.54, L.plateH * 0.52, (L.hasRadioRig ? 0.062 : 0.028) * S],
        layer: 'equipment'
    });
    addCollider({
        name: 'col_vest_torso_wrap',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.cummerY, 0],
        halfExtents: [L.cavityHalfW + (L.hasRadioRig ? 0.065 : 0.028) * S, L.cummerH * 0.65, L.cavityHalfD + 0.02 * S],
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