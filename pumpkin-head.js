// Asset: pumpkin_head | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory (helmet, hide_hair) | Rig: hinge_mechanism (lid_pivot + core_pivot + skinned stem)
// Vinyl Chibi carved jack-o'-lantern headgear with articulated hinged crown lid, glowing ember core, and vine wreath.

export const meta = {
    id: 'pumpkin_head',
    name: 'Carved Pumpkin Head',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'socket',
        clearanceRadius: 0.36,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y',
        hairOcclusion: 'hide_hair'
    },
    affordances: ['equippable_head', 'openable_lid', 'glowing_core'],
    sceneTags: ['pumpkin', 'helmet', 'halloween', 'wearable', 'holiday', 'fantasy'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'harvest_amber',
            options: ['harvest_amber', 'spectral_jade', 'midnight_amethyst']
        },
        fitClearance: { type: 'number', group: 'proportion', default: 1.05, min: 0.95, max: 1.2, step: 0.05 },
        ribCount: { type: 'number', group: 'structure', default: 10, min: 8, max: 12, step: 2 },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        hasVineCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Harvest Lantern',
            values: { colorway: 'harvest_amber', fitClearance: 1.05, ribCount: 10, openAmount: 0.0, hasVineCrown: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Gourd',
            values: { colorway: 'harvest_amber', fitClearance: 0.95, ribCount: 8, openAmount: 0.0, hasVineCrown: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Harvest Crown',
            values: { colorway: 'harvest_amber', fitClearance: 1.2, ribCount: 12, openAmount: 0.2, hasVineCrown: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Spectral Night Open',
            values: { colorway: 'spectral_jade', fitClearance: 1.05, ribCount: 10, openAmount: 0.6, hasVineCrown: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Amethyst Carved Mask',
            values: { colorway: 'midnight_amethyst', fitClearance: 1.1, ribCount: 8, openAmount: 0.4, hasVineCrown: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['golden_vinyl_ranger', 'witch_pointed_hat', 'tattered_harvest_cape', 'lantern_staff'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
        makeLatheProfile, makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeFaceted,
        makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
        inferEquipmentRoleProfile, evalWearableClearance,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['harvest_amber', 'spectral_jade', 'midnight_amethyst'], 'harvest_amber');
    const fitClearance = clamp(options.fitClearance, 0.95, 1.2, 1.05);
    const ribCount = clampInt(options.ribCount, 8, 12, 10);
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const hasVineCrown = options.hasVineCrown !== undefined ? Boolean(options.hasVineCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, fitClearance, ribCount, openAmount, hasVineCrown, nightMode, scale: S });

    const PALETTES = {
        harvest_amber: {
            rind: '#E66E24',
            rindDark: '#A84214',
            inner: '#F2B86B',
            stem: '#4E6B38',
            leaf: '#C94E28',
            leather: '#5A3A22',
            metal: '#C89B46',
            core: '#FF9E2C'
        },
        spectral_jade: {
            rind: '#3E7A62',
            rindDark: '#234D3D',
            inner: '#86B89E',
            stem: '#3B4A3E',
            leaf: '#4D9E7A',
            leather: '#3A3E46',
            metal: '#B8C4D0',
            core: '#00E5FF'
        },
        midnight_amethyst: {
            rind: '#5C3B7A',
            rindDark: '#392252',
            inner: '#A47EC2',
            stem: '#4A3A30',
            leaf: '#9E3B68',
            leather: '#3E2A38',
            metal: '#D4A24C',
            core: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.harvest_amber;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('helmet', {
        headH: 0.42,
        fitClearance,
        buildWidth: roleProfile.hostBuildWidth
    });

    const headH = 0.42 * S;
    const rInnerX = Math.max(0.215 * S, (clr.innerRx || 0.22) * S);
    const rInnerZ = Math.max(0.215 * S, (clr.innerRz || 0.22) * S);
    const wallThick = 0.032 * S;
    const rOuterX = rInnerX + wallThick;
    const rOuterZ = rInnerZ + wallThick * 0.96;
    const pumpkinRy = Math.max(0.225 * S, headH * 0.56);
    const headCenterY = -headH * 0.48;
    const lidRimY = headCenterY + pumpkinRy * 0.68;
    const rLid = rOuterX * 0.66;
    const rNeckOpen = rInnerX * 0.80;

    const L = strictLayout({
        S,
        headH,
        headCenterY,
        rInnerX,
        rInnerZ,
        wallThick,
        rOuterX,
        rOuterZ,
        pumpkinRy,
        lidRimY,
        rLid,
        rNeckOpen,
        ribCount,
        hasVineCrown,
        botRimY: headCenterY - pumpkinRy * 0.82
    });

    const matRind = makeMat('mat_pumpkin_rind', 'organic_skin', {
        color: pal.rind,
        roughness: 0.44,
        metalness: 0.04,
        microTexture: true,
        microKind: 'hide_wrinkle',
        aoMode: 'warm',
        aoBottom: 0.72,
        aoTop: 1.05
    });
    const matRindDark = makeMat('mat_pumpkin_rind_dark', 'primary_surface', {
        color: pal.rindDark,
        roughness: 0.54,
        metalness: 0.04,
        microTexture: true,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matInner = makeMat('mat_pumpkin_inner', 'wood_natural', {
        color: pal.inner,
        roughness: 0.84,
        metalness: 0.02,
        microTexture: true,
        microKind: 'cork',
        aoMode: 'warm'
    });
    const matStem = makeMat('mat_stem_bark', 'wood_natural', {
        color: pal.stem,
        roughness: 0.78,
        metalness: 0.03,
        microTexture: true,
        microKind: 'bark',
        aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_autumn_leaf', 'secondary_trim', {
        color: pal.leaf,
        roughness: 0.58,
        metalness: 0.04,
        microTexture: true,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matLeather = makeMat('mat_leather_trim', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.04,
        microTexture: true,
        microKind: 'leather',
        aoMode: 'warm'
    });
    const matMetal = makeMat('mat_iron_hardware', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.88
    });
    const matCore = makeMat('mat_ember_core', 'emissive_core', {
        color: pal.core,
        roughness: 0.14,
        metalness: 0.10,
        emissive: pal.core,
        emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.35,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
        color: '#FFF6E5',
        roughness: 0.48,
        metalness: 0.02
    });

    const matRuneDecal = makeCanvasDecal('mat_harvest_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#3A2618';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.core;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.36, cy + r * 0.36);
        ctx.lineTo(cx - r * 0.36, cy + r * 0.36);
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = pal.core;
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.06, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.36,
        metalness: 0.25,
        dayEmissive: pal.core,
        dayEmissiveIntensity: 0.12,
        nightEmissive: pal.core,
        nightEmissiveIntensity: 0.85,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.harvest_amber;
        if (matByName.mat_pumpkin_rind) matByName.mat_pumpkin_rind.color.set(p.rind);
        if (matByName.mat_pumpkin_rind_dark) matByName.mat_pumpkin_rind_dark.color.set(p.rindDark);
        if (matByName.mat_pumpkin_inner) matByName.mat_pumpkin_inner.color.set(p.inner);
        if (matByName.mat_stem_bark) matByName.mat_stem_bark.color.set(p.stem);
        if (matByName.mat_autumn_leaf) matByName.mat_autumn_leaf.color.set(p.leaf);
        if (matByName.mat_leather_trim) matByName.mat_leather_trim.color.set(p.leather);
        if (matByName.mat_iron_hardware) matByName.mat_iron_hardware.color.set(p.metal);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(p.core);
            setDayEmissive(matByName.mat_ember_core, p.core, 0.35);
            setNightEmissive(matByName.mat_ember_core, p.core, 1.55);
        }
        if (matByName.mat_harvest_rune_decal) {
            setDayEmissive(matByName.mat_harvest_rune_decal, p.core, 0.12);
            setNightEmissive(matByName.mat_harvest_rune_decal, p.core, 0.85);
        }
    });

    // ---- 1. Primary Sculpted Pumpkin Shell (Watertight Double-Walled Hollow Gourd) ----
    const bodyGroup = markNamedPart(makeGroup('pumpkin_body_group'));
    animGroup.add(bodyGroup);

    const shellPts = [];
    const segShell = 12;
    const thetaBot = -0.96;
    const thetaTop = 0.74;
    for (let i = 0; i <= segShell; i++) {
        const t = i / segShell;
        const th = thetaBot + (thetaTop - thetaBot) * t;
        const rx = Math.max(L.rNeckOpen, Math.cos(th) * L.rOuterX * (1.0 + 0.04 * Math.sin(t * Math.PI)));
        const y = L.headCenterY + Math.sin(th) * L.pumpkinRy;
        shellPts.push([rx, y]);
    }
    shellPts.push([L.rLid * 0.94, L.lidRimY]);
    shellPts.push([L.rLid * 0.82, L.lidRimY - 0.012 * S]);
    for (let i = segShell; i >= 0; i--) {
        const t = i / segShell;
        const th = thetaBot + (thetaTop - thetaBot) * t;
        const rx = Math.max(L.rNeckOpen - 0.014 * S, Math.cos(th) * L.rInnerX);
        const y = L.headCenterY + Math.sin(th) * (L.pumpkinRy - L.wallThick * 0.85);
        shellPts.push([rx, y]);
    }
    shellPts.push([shellPts[0][0], shellPts[0][1]]);

    const bodyShellGeo = makeLatheProfile(shellPts, 28, [1.0, 1.0, L.rOuterZ / L.rOuterX], 38);
    const bodyShellMesh = markNamedPart(makeMesh('pumpkin_core_shell', bodyShellGeo, matRind));
    bodyGroup.add(bodyShellMesh);

    const innerRimGeo = makeLatheProfile([
        [L.rLid * 0.82, L.lidRimY - 0.014 * S],
        [L.rLid * 0.95, L.lidRimY + 0.002 * S],
        [L.rLid * 0.96, L.lidRimY - 0.016 * S],
        [L.rLid * 0.80, L.lidRimY - 0.024 * S],
        [L.rLid * 0.82, L.lidRimY - 0.014 * S]
    ], 24, [1.0, 1.0, L.rOuterZ / L.rOuterX], 35);
    bodyGroup.add(makeMesh('pumpkin_carved_rim', innerRimGeo, matInner));

    // ---- Sculpted Radial Pumpkin Lobes / Ribs (ribCount = 8 | 10 | 12) ----
    const lobeRadius = (2 * Math.PI * L.rOuterX / L.ribCount) * 0.44;
    for (let i = 0; i < L.ribCount; i++) {
        const ang = (i / L.ribCount) * Math.PI * 2 + Math.PI / L.ribCount;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const bulgeJitter = 1.0 + (rand() - 0.5) * 0.05;
        const pts = [];
        const radii = [];
        const steps = 9;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const th = thetaBot + 0.04 + (thetaTop - thetaBot - 0.08) * u;
            const radialEnv = Math.cos(th);
            const rX = (L.rOuterX * 0.94 * radialEnv + 0.012 * S) * bulgeJitter;
            const rZ = (L.rOuterZ * 0.94 * radialEnv + 0.012 * S) * bulgeJitter;
            const y = L.headCenterY + Math.sin(th) * L.pumpkinRy * 0.98;
            pts.push([sinA * rX, y, cosA * rZ]);
            const taper = Math.sin(u * Math.PI);
            radii.push(lobeRadius * (0.42 + 0.62 * Math.pow(Math.max(0.08, taper), 0.55)));
        }
        const ribGeo = makeTaperedTube(pts, radii, 12, 8, {
            profile: 'round',
            aspect: 1.12,
            normalHint: [sinA, 0, cosA]
        });
        bodyGroup.add(makeMesh(`pumpkin_lobe_${i + 1}`, ribGeo, matRind));
    }

    // ---- 2. Bottom Stitched Leather Neck Collar & Brass Rivets ----
    const collarGeo = makeLatheProfile([
        [L.rNeckOpen - 0.010 * S, L.botRimY - 0.010 * S],
        [L.rNeckOpen + 0.026 * S, L.botRimY - 0.008 * S],
        [L.rNeckOpen + 0.032 * S, L.botRimY + 0.014 * S],
        [L.rNeckOpen + 0.018 * S, L.botRimY + 0.034 * S],
        [L.rNeckOpen - 0.012 * S, L.botRimY + 0.022 * S],
        [L.rNeckOpen - 0.010 * S, L.botRimY - 0.010 * S]
    ], 24, [1.0, 1.0, L.rOuterZ / L.rOuterX], 35);
    bodyGroup.add(markNamedPart(makeMesh('neck_leather_collar', collarGeo, matLeather)));

    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const riv = makeMesh(`collar_rivet_${i + 1}`, makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.006 * S, 2, 2.5), matMetal);
        riv.position.set(
            Math.sin(a) * (L.rNeckOpen + 0.024 * S),
            L.botRimY + 0.008 * S,
            Math.cos(a) * (L.rNeckOpen + 0.024 * S) * (L.rOuterZ / L.rOuterX)
        );
        bodyGroup.add(riv);
    }

    // ---- 3. Carved Jack-o'-Lantern Face (Asymmetric Eyes, Nose, Jagged Grin + Glowing Ember Cavities) ----
    const faceZ = L.rOuterZ + 0.008 * S;
    const eyeY = L.headCenterY + 0.048 * S;
    const eyeSpanX = 0.092 * S;

    const leftEyePts = [
        [-0.048 * S, -0.022 * S],
        [0.044 * S, -0.028 * S],
        [0.012 * S, 0.044 * S]
    ];
    const rightEyePts = [
        [-0.044 * S, -0.026 * S],
        [0.050 * S, -0.018 * S],
        [-0.016 * S, 0.048 * S]
    ];
    const eyeSpecs = [
        { tag: 'l', x: eyeSpanX, pts: leftEyePts, yaw: 0.30, roll: -0.06 },
        { tag: 'r', x: -eyeSpanX, pts: rightEyePts, yaw: -0.30, roll: 0.08 }
    ];
    for (const es of eyeSpecs) {
        const frameGeo = makeBeveledExtrude(es.pts, 0.036 * S, 0.008 * S, { cornerRadius: 0.006 * S, bevelSegments: 2 });
        const frameMesh = markNamedPart(makeMesh(`carved_eye_frame_${es.tag}`, frameGeo, matRindDark));
        frameMesh.position.set(es.x, eyeY, faceZ - 0.028 * S);
        frameMesh.rotation.set(-0.08, es.yaw, es.roll);
        bodyGroup.add(frameMesh);

        const glowPts = es.pts.map(([px, py]) => [px * 0.72, py * 0.72]);
        const glowGeo = makeBeveledExtrude(glowPts, 0.018 * S, 0.004 * S, { cornerRadius: 0.004 * S, bevelSegments: 1 });
        const glowMesh = makeMesh(`carved_eye_glow_${es.tag}`, glowGeo, matCore, false);
        glowMesh.position.set(es.x, eyeY, faceZ - 0.012 * S);
        glowMesh.rotation.set(-0.08, es.yaw, es.roll);
        bodyGroup.add(glowMesh);
    }

    const nosePts = [
        [-0.026 * S, -0.018 * S],
        [0.026 * S, -0.018 * S],
        [0.0, 0.028 * S]
    ];
    const noseFrame = makeMesh('carved_nose_frame', makeBeveledExtrude(nosePts, 0.032 * S, 0.006 * S, { cornerRadius: 0.004 * S, bevelSegments: 2 }), matRindDark);
    noseFrame.position.set(0, L.headCenterY - 0.004 * S, faceZ - 0.014 * S);
    const noseGlow = makeMesh('carved_nose_glow', makeBeveledExtrude(nosePts.map(([px, py]) => [px * 0.68, py * 0.68]), 0.016 * S, 0.003 * S, { cornerRadius: 0.003 * S }), matCore, false);
    noseGlow.position.set(0, L.headCenterY - 0.004 * S, faceZ - 0.002 * S);
    bodyGroup.add(noseFrame, noseGlow);

    const mouthPts = [
        [-0.125 * S, 0.022 * S],
        [-0.068 * S, -0.034 * S],
        [0.0, -0.044 * S],
        [0.068 * S, -0.034 * S],
        [0.125 * S, 0.024 * S],
        [0.072 * S, 0.004 * S],
        [0.0, -0.004 * S],
        [-0.072 * S, 0.004 * S]
    ];
    const mouthY = L.headCenterY - 0.078 * S;
    const mouthFrame = markNamedPart(makeMesh('carved_mouth_frame', makeBeveledExtrude(mouthPts, 0.042 * S, 0.008 * S, { cornerRadius: 0.005 * S, bevelSegments: 2 }), matRindDark));
    mouthFrame.position.set(0, mouthY, faceZ - 0.036 * S);
    mouthFrame.rotation.x = 0.14;
    const mouthGlow = makeMesh('carved_mouth_glow', makeBeveledExtrude(mouthPts.map(([px, py]) => [px * 0.84, py * 0.72]), 0.018 * S, 0.003 * S, { cornerRadius: 0.003 * S }), matCore, false);
    mouthGlow.position.set(0, mouthY, faceZ - 0.018 * S);
    mouthGlow.rotation.x = 0.14;
    bodyGroup.add(mouthFrame, mouthGlow);

    const teethCfg = [
        { x: -0.056 * S, y: mouthY + 0.002 * S, rotZ: 0.08 },
        { x: 0.048 * S, y: mouthY + 0.004 * S, rotZ: -0.06 },
        { x: -0.018 * S, y: mouthY - 0.028 * S, rotZ: -0.05 },
        { x: 0.078 * S, y: mouthY - 0.014 * S, rotZ: 0.12 }
    ];
    for (let i = 0; i < teethCfg.length; i++) {
        const tc = teethCfg[i];
        const tooth = makeMesh(`carved_tooth_${i + 1}`, makeRoundedBox(0.024 * S, 0.028 * S, 0.026 * S, 0.005 * S, 2, 2.3), matInner);
        tooth.position.set(tc.x, tc.y, faceZ - 0.012 * S - Math.abs(tc.x) * 0.12);
        tooth.rotation.set(0.14, tc.x * 1.1, tc.rotZ);
        bodyGroup.add(tooth);
    }

    // ---- 4. Hero Asymmetry: Left-Temple Stitched Leather Patch & Front Harvest Clasp Medallion ----
    const patchMesh = markNamedPart(makeMesh('temple_repair_patch', makeRoundedBox(0.018 * S, 0.078 * S, 0.068 * S, 0.006 * S, 2, 2.4), matLeather));
    patchMesh.position.set(L.rOuterX + 0.004 * S, L.headCenterY + 0.028 * S, -0.032 * S);
    patchMesh.rotation.set(0.06, -0.14, -0.12);
    bodyGroup.add(patchMesh);

    for (let i = 0; i < 3; i++) {
        const st = makeMesh(`patch_stitch_${i + 1}`, makeRoundedBox(0.014 * S, 0.008 * S, 0.024 * S, 0.003 * S, 2, 2.3), matMetal);
        st.position.set(L.rOuterX + 0.012 * S, L.headCenterY + (0.006 + i * 0.022) * S, -0.032 * S);
        st.rotation.set(0.06, -0.14, -0.12);
        bodyGroup.add(st);
    }

    const claspBase = markNamedPart(makeMesh('front_clasp_medallion', makeLatheProfile([
        [0, -0.010 * S],
        [0.036 * S, -0.010 * S],
        [0.038 * S, 0.006 * S],
        [0.032 * S, 0.014 * S],
        [0, 0.014 * S]
    ], 18, null, 32), matMetal));
    claspBase.rotation.x = Math.PI * 0.5 - 0.34;
    claspBase.position.set(0, L.lidRimY - 0.026 * S, L.rLid * 0.96 + 0.022 * S);
    bodyGroup.add(claspBase);

    mountSurfaceDecal('harvest_rune_badge', claspBase, matRuneDecal, [0.056 * S, 0.056 * S], {
        face: '+y',
        shape: 'circle',
        surfaceOffset: 0.0045,
        conformToSurface: 'auto',
        parent: claspBase
    });

    // ---- 5. Interior Glowing Ember Core (core_pivot — Visible When Lid Opens) ----
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.headCenterY + 0.045 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.9 }
    }));
    const candleDish = makeMesh('inner_candle_dish', makeLatheProfile([
        [0, -0.018 * S],
        [0.064 * S, -0.018 * S],
        [0.072 * S, -0.004 * S],
        [0.058 * S, 0.004 * S],
        [0, 0.002 * S]
    ], 16, null, 35), matMetal);
    const candleStub = makeMesh('inner_candle_wax', makeLatheProfile([
        [0, 0],
        [0.034 * S, 0],
        [0.032 * S, 0.048 * S],
        [0.024 * S, 0.052 * S],
        [0, 0.046 * S]
    ], 14, null, 35), matWax);
    const emberGem = markNamedPart(makeMesh('inner_ember_crystal', makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), matCore, false));
    emberGem.position.set(0, 0.088 * S, 0);
    corePivot.add(candleDish, candleStub, emberGem);

    // ---- 6. Rear Wrought-Iron Hinge Bridge (Embedded >= 0.015m into Body) ----
    const hingeZ = -L.rLid * 0.92;
    const hingeStrapLower = markNamedPart(makeMesh('rear_hinge_strap_lower', makeRoundedBox(0.058 * S, 0.074 * S, 0.024 * S, 0.006 * S, 2, 2.4), matMetal));
    hingeStrapLower.position.set(0, L.lidRimY - 0.032 * S, hingeZ - 0.012 * S);
    hingeStrapLower.rotation.x = 0.28;
    bodyGroup.add(hingeStrapLower);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const kn = makeMesh(`rear_hinge_knuckle_${idx + 1}`, makeRoundedBox(0.022 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.5), matMetal);
        kn.position.set(sgn * 0.024 * S, L.lidRimY + 0.002 * S, hingeZ - 0.004 * S);
        bodyGroup.add(kn);
    }

    // ---- 7. Articulated Hinged Pumpkin Crown Lid (lid_pivot -> lid_open_offset) ----
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidRimY, hingeZ], {
        role: 'lid_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-85, 0] },
        defaultOpenRatio: openAmount
    }));
    const openRad = -openAmount * (72 * Math.PI / 180);
    const lidOpenOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', [openRad, 0, 0]);
    const lidCenterZ = -hingeZ;

    const lidCapPts = [
        [0, 0.068 * S],
        [L.rLid * 0.36, 0.064 * S],
        [L.rLid * 0.74, 0.044 * S],
        [L.rLid * 1.02, 0.006 * S],
        [L.rLid * 0.94, -0.006 * S],
        [L.rLid * 0.78, -0.014 * S],
        [0, -0.012 * S]
    ];
    const lidCapGeo = makeLatheProfile(lidCapPts, 24, [1.0, 1.0, L.rOuterZ / L.rOuterX], 36);
    const lidCapMesh = markNamedPart(makeMesh('pumpkin_lid_cap', lidCapGeo, matRind));
    lidCapMesh.position.set(0, 0.004 * S, lidCenterZ);
    lidOpenOffset.add(lidCapMesh);

    const lidPlugGeo = makeLatheProfile([
        [0, -0.016 * S],
        [L.rLid * 0.76, -0.016 * S],
        [L.rLid * 0.78, -0.002 * S],
        [0, -0.002 * S]
    ], 20, [1.0, 1.0, L.rOuterZ / L.rOuterX], 35);
    const lidPlug = makeMesh('pumpkin_lid_liner', lidPlugGeo, matInner);
    lidPlug.position.set(0, 0.004 * S, lidCenterZ);
    lidOpenOffset.add(lidPlug);

    for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const cA = Math.cos(a);
        const sA = Math.sin(a);
        const lidRibGeo = makeTaperedTube([
            [sA * 0.026 * S, 0.066 * S, lidCenterZ + cA * 0.026 * S],
            [sA * L.rLid * 0.56, 0.052 * S, lidCenterZ + cA * L.rLid * 0.56 * (L.rOuterZ / L.rOuterX)],
            [sA * L.rLid * 0.96, 0.010 * S, lidCenterZ + cA * L.rLid * 0.96 * (L.rOuterZ / L.rOuterX)]
        ], [0.014 * S, 0.028 * S, 0.018 * S], 8, 6);
        lidOpenOffset.add(makeMesh(`pumpkin_lid_rib_${i + 1}`, lidRibGeo, matRind));
    }

    const hingeStrapUpper = makeMesh('rear_hinge_strap_upper', makeRoundedBox(0.054 * S, 0.018 * S, 0.072 * S, 0.005 * S, 2, 2.4), matMetal);
    hingeStrapUpper.position.set(0, 0.018 * S, 0.032 * S);
    hingeStrapUpper.rotation.x = -0.22;
    lidOpenOffset.add(hingeStrapUpper);

    const claspHasp = makeMesh('front_clasp_hasp', makeRoundedBox(0.034 * S, 0.042 * S, 0.016 * S, 0.005 * S, 2, 2.4), matMetal);
    claspHasp.position.set(0, 0.008 * S, lidCenterZ + L.rLid * 0.98);
    claspHasp.rotation.x = -0.30;
    lidOpenOffset.add(claspHasp);

    // ---- 8. Skinned Curved Gourd Stem (crest_plume_pivot -> plume_1..3_bone) ----
    const stemCollar = makeMesh('stem_base_collar', makeLatheProfile([
        [0, 0],
        [0.058 * S, 0],
        [0.046 * S, 0.024 * S],
        [0.034 * S, 0.036 * S],
        [0, 0.036 * S]
    ], 12, null, 35), matStem);
    stemCollar.position.set(0, 0.056 * S, lidCenterZ);
    lidOpenOffset.add(stemCollar);

    const crestPlumePivot = markNamedPart(makeBonePivot('crest_plume_pivot', lidOpenOffset, [0, 0.068 * S, lidCenterZ], {
        role: 'crest_plume',
        kind: 'skinned_bone',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: { x: [-24, 24], z: [-24, 24] }
    }));
    makeSkinnedTube('pumpkin_twisted_stem', [
        [0, -0.010 * S, 0],
        [0.014 * S, 0.048 * S, -0.008 * S],
        [0.046 * S, 0.108 * S, -0.028 * S],
        [0.088 * S, 0.146 * S, -0.044 * S]
    ], [0.036 * S, 0.026 * S, 0.018 * S, 0.012 * S], matStem, {
        boneCount: 3,
        bonePrefix: 'plume',
        parent: crestPlumePivot,
        pinRoot: true,
        tubularSeg: 14,
        radialSeg: 8
    });

    // ---- 9. Optional Vine Wreath, Curly Tendrils & Autumn Leaves (hasVineCrown structure knob) ----
    if (L.hasVineCrown) {
        const wreathPts = [];
        const wreathSeg = 18;
        for (let i = 0; i <= wreathSeg; i++) {
            const a = (i / wreathSeg) * Math.PI * 2;
            const wave = Math.sin(a * 4) * 0.008 * S;
            wreathPts.push([
                Math.sin(a) * (L.rLid * 0.88 + wave),
                0.024 * S + Math.cos(a * 3) * 0.006 * S,
                lidCenterZ + Math.cos(a) * (L.rLid * 0.88 + wave) * (L.rOuterZ / L.rOuterX)
            ]);
        }
        lidOpenOffset.add(markNamedPart(makeMesh('vine_wreath_ring', makeTaperedTube(wreathPts, 0.012 * S, 24, 6), matStem)));

        const tendrilL = makeTaperedTube([
            [0.032 * S, 0.068 * S, lidCenterZ + 0.028 * S],
            [0.088 * S, 0.072 * S, lidCenterZ + 0.068 * S],
            [0.128 * S, 0.056 * S, lidCenterZ + 0.042 * S],
            [0.118 * S, 0.064 * S, lidCenterZ + 0.018 * S]
        ], [0.009 * S, 0.007 * S, 0.005 * S, 0.003 * S], 12, 6);
        const tendrilR = makeTaperedTube([
            [-0.028 * S, 0.068 * S, lidCenterZ - 0.018 * S],
            [-0.092 * S, 0.062 * S, lidCenterZ - 0.054 * S],
            [-0.126 * S, 0.042 * S, lidCenterZ - 0.024 * S],
            [-0.106 * S, 0.048 * S, lidCenterZ + 0.004 * S]
        ], [0.009 * S, 0.007 * S, 0.005 * S, 0.003 * S], 12, 6);
        lidOpenOffset.add(
            makeMesh('vine_tendril_l', tendrilL, matStem),
            makeMesh('vine_tendril_r', tendrilR, matStem)
        );

        const leafShape = [
            [0, 0],
            [0.032 * S, 0.018 * S],
            [0.042 * S, 0.052 * S],
            [0.016 * S, 0.076 * S],
            [0, 0.094 * S],
            [-0.016 * S, 0.076 * S],
            [-0.042 * S, 0.052 * S],
            [-0.032 * S, 0.018 * S]
        ];
        const leafAngles = [0.45, 1.35, 2.45, 3.85, 5.20];
        for (let i = 0; i < leafAngles.length; i++) {
            const a = leafAngles[i];
            const leafMesh = makeMesh(`autumn_leaf_${i + 1}`, makeBeveledExtrude(leafShape, 0.008 * S, 0.002 * S, { cornerRadius: 0.003 * S }), matLeaf);
            leafMesh.position.set(
                Math.sin(a) * L.rLid * 0.42,
                0.064 * S,
                lidCenterZ + Math.cos(a) * L.rLid * 0.42
            );
            leafMesh.rotation.set(Math.PI * 0.44 + (rand() - 0.5) * 0.14, a, (rand() - 0.5) * 0.16);
            lidOpenOffset.add(leafMesh);
        }

        for (let i = 0; i < 2; i++) {
            const charm = makeMesh(`vine_brass_charm_${i + 1}`, makeRoundedBox(0.022 * S, 0.022 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal);
            charm.position.set(-0.118 * S + i * 0.026 * S, 0.034 * S - i * 0.012 * S, lidCenterZ - 0.018 * S + i * 0.022 * S);
            lidOpenOffset.add(charm);
        }
    }

    // ---- 10. Sockets & Analytical Colliders ----
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], {
        provides: 'helmet',
        hairOcclusion: 'hide_hair'
    });
    addSocket('top_stack', lidOpenOffset, [0, 0.072 * S, lidCenterZ], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    addCollider({
        name: 'col_pumpkin_body',
        type: 'sphere',
        parentNode: animGroup,
        center: [0, L.headCenterY, 0],
        radius: L.rOuterX * 1.04,
        layer: 'equipment'
    });
    addCollider({
        name: 'col_pumpkin_lid',
        type: 'box',
        parentNode: lidPivot,
        center: [0, 0.08 * S, lidCenterZ],
        halfExtents: [L.rLid * 0.95, 0.095 * S, L.rLid * 0.95],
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