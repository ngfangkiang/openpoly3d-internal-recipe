// Asset: chainmail_hauberk | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Sculpted medieval chainmail hauberk with gambeson liner, articulated pauldrons, baldric & belted pouch.
// Rig: handheld_showcase | Pivot: attach-point (locked) | Hybrid Skinned Waist Cord

export const meta = {
    id: 'chainmail_hauberk',
    name: 'Chainmail Hauberk',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'handheld_showcase',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_torso', 'hinged_pouch', 'articulated_pauldrons'],
    sceneTags: ['armor', 'chainmail', 'medieval', 'knight', 'wearable', 'torso'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_steel', options: ['iron_steel', 'royal_gilded', 'dark_raven'] },
        pauldronsTier: { type: 'number', group: 'proportion', default: 2, min: 1, max: 3, step: 1 },
        skirtLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.25, step: 0.1 },
        hasBeltAndPouch: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.25 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Knightly Hauberk', values: { colorway: 'iron_steel', pauldronsTier: 2, skirtLength: 1.0, hasBeltAndPouch: true, openAmount: 0.0, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Light Haubergeon', values: { colorway: 'iron_steel', pauldronsTier: 1, skirtLength: 0.75, hasBeltAndPouch: false, openAmount: 0.0, nightMode: false, scale: 0.9 } },
        grand_max: { label: 'Royal Paladin Mail', values: { colorway: 'royal_gilded', pauldronsTier: 3, skirtLength: 1.25, hasBeltAndPouch: true, openAmount: 0.25, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Night Watch Mail', values: { colorway: 'dark_raven', pauldronsTier: 2, skirtLength: 1.05, hasBeltAndPouch: true, openAmount: 0.5, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Open-Flap Vanguard', values: { colorway: 'royal_gilded', pauldronsTier: 3, skirtLength: 0.85, hasBeltAndPouch: true, openAmount: 1.0, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['knight_kite_shield', 'kettle_helm', 'arming_sword', 'leather_war_boots'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        registerJoint, registerStyleUpdater, markNamedPart,
        makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeSubdividedSheet, makeCurvedPatch, makeFaceted,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap, makeSkinnedTube,
        makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
        inferEquipmentRoleProfile, evalWearableClearance,
        addSocket, addCollider, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_steel', 'royal_gilded', 'dark_raven'], 'iron_steel');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const skirtLength = clamp(options.skirtLength, 0.75, 1.25, 1.0);
    const hasBeltAndPouch = options.hasBeltAndPouch !== undefined ? Boolean(options.hasBeltAndPouch) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, pauldronsTier, skirtLength, hasBeltAndPouch, openAmount, nightMode, scale: S });

    const PALETTES = {
        iron_steel: { mail: '#9DA8B6', trim: '#D4A24C', gambeson: '#DDD2BC', leather: '#5A3A22', core: '#FF9E2C', crestBg: '#7A2530' },
        royal_gilded: { mail: '#B8C4D0', trim: '#E0B252', gambeson: '#2F5FA8', leather: '#4B2E1A', core: '#00E5FF', crestBg: '#1D3E78' },
        dark_raven: { mail: '#454D59', trim: '#B58A4A', gambeson: '#4A2B33', leather: '#32221B', core: '#FF3B6B', crestBg: '#2A2330' }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_steel;

    const roleProfile = inferEquipmentRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const clr = evalWearableClearance('cape_gear', {
        pauldronsTier,
        buildWidth: roleProfile.hostBuildWidth,
        fitClearance: 1.0
    });

    const torsoH = 0.50 * S;
    const bodyBaseY = -torsoH * 0.42;
    const buildWidth = roleProfile.hostBuildWidth * (1 + (pauldronsTier - 1) * 0.04);

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH,
        buildWidth,
        chestRx: 0.165 * S * buildWidth,
        chestRz: 0.118 * S * buildWidth,
        waistTuck: 0.84,
        hipFlare: 1.12
    });

    const waistSlice = torsoSpec.evalAtY(torsoH * 0.24);
    const shoulderSlice = torsoSpec.evalAtY(torsoH * 0.84);
    const neckSlice = torsoSpec.evalAtY(torsoH * 0.96);

    const L = strictLayout({
        S,
        torsoH,
        bodyBaseY,
        waistY: torsoH * 0.24,
        waistWorldY: bodyBaseY + torsoH * 0.24,
        waistRx: waistSlice.rx,
        waistRz: waistSlice.rz,
        shoulderY: torsoH * 0.84,
        shoulderWorldY: bodyBaseY + torsoH * 0.84,
        shoulderRx: Math.max(shoulderSlice.rx, (clr.collarHalfW || 0.17) * S * 0.82),
        neckY: torsoH * 0.95,
        neckRx: neckSlice.rx * 0.96,
        neckRz: neckSlice.rz * 0.96,
        sleeveLen: (0.21 + (pauldronsTier - 1) * 0.025) * S,
        rSleeveTop: 0.078 * S,
        rSleeveBot: 0.064 * S,
        skirtH: 0.26 * S * skirtLength,
        skirtStartY: torsoH * 0.14,
        rRondel: 0.044 * S,
        rRivet: 0.0085 * S,
        rRing: 0.022 * S,
        rGem: 0.017 * S
    });

    const matMail = makeMat('mat_hauberk_mail', 'primary_surface', {
        color: pal.mail, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
        microKind: 'scales', normalScale: 0.85, weathering: 'subtle'
    });
    const matTrim = makeMat('mat_hauberk_brass', 'metal_hardware', {
        color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', normalScale: 0.35
    });
    const matGambeson = makeMat('mat_hauberk_gambeson', 'cloth_accent', {
        color: pal.gambeson, roughness: 0.84, metalness: 0.02,
        microKind: 'cloth_fold', normalScale: 0.70
    });
    const matLeather = makeMat('mat_hauberk_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather', normalScale: 0.65, weathering: 'subtle'
    });
    const matCore = makeMat('mat_hauberk_core', 'emissive_core', {
        color: pal.core, roughness: 0.12, metalness: 0.12,
        emissive: pal.core, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: pal.core, dayEmissiveIntensity: 0.22,
        nightEmissive: pal.core, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const decalCrest = makeCanvasDecal('decal_hauberk_crest', (ctx, w, h) => {
        drawCivilizationMotif(ctx, w, h, 'medieval_heraldry', {
            bgColor: pal.crestBg,
            primaryColor: pal.trim,
            accentColor: '#FFF6E5'
        });
    }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_steel;
        if (matByName.mat_hauberk_mail) matByName.mat_hauberk_mail.color.set(p.mail);
        if (matByName.mat_hauberk_brass) matByName.mat_hauberk_brass.color.set(p.trim);
        if (matByName.mat_hauberk_gambeson) matByName.mat_hauberk_gambeson.color.set(p.gambeson);
        if (matByName.mat_hauberk_leather) matByName.mat_hauberk_leather.color.set(p.leather);
        if (matByName.mat_hauberk_core) {
            matByName.mat_hauberk_core.color.set(p.core);
            setDayEmissive(matByName.mat_hauberk_core, p.core, 0.22);
            setNightEmissive(matByName.mat_hauberk_core, p.core, 1.45);
        }
    });

    const hauberkBody = makeGroup('hauberk_body');
    hauberkBody.position.set(0, L.bodyBaseY, 0);
    animGroup.add(hauberkBody);

    // 1. Primary Torso Massing: Padded Gambeson Under-Layer + Riveted Chainmail Shell
    const gambesonGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.97, {
        segY: 14, segA: 24, clearance: 0.004 * S, thickness: 0.012 * S, hemFlare: 0.008 * S
    });
    const gambesonMesh = markNamedPart(makeMesh('gambeson_under_shell', gambesonGeo, matGambeson));
    hauberkBody.add(gambesonMesh);

    const mailTorsoGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, L.torsoH * 0.93, {
        segY: 16, segA: 28, clearance: 0.018 * S, thickness: 0.014 * S, hemFlare: 0.014 * S, isArmorPlate: true
    });
    const mailTorsoMesh = markNamedPart(makeMesh('chainmail_torso_shell', mailTorsoGeo, matMail));
    hauberkBody.add(mailTorsoMesh);

    // 2. Neck Collar, Leather Rim, V-Slit Lacing & Rear Nape Guard
    const collarPts = [];
    const collarSegs = 20;
    for (let i = 0; i < collarSegs; i++) {
        const ang = (i / collarSegs) * Math.PI * 2;
        const p = torsoSpec.evalOuterSurfaceAt(L.neckY, ang, 0.006 * S);
        collarPts.push([p[0], p[1] + 0.004 * S, p[2]]);
    }
    const collarRim = markNamedPart(makeMesh('collar_leather_rim', makeTaperedTube(collarPts, 0.016 * S, 24, 8, { closed: true }), matLeather));
    hauberkBody.add(collarRim);

    const gorgetPts = [];
    for (let i = 0; i < collarSegs; i++) {
        const ang = (i / collarSegs) * Math.PI * 2;
        const p = torsoSpec.evalOuterSurfaceAt(L.neckY - 0.022 * S, ang, 0.010 * S);
        gorgetPts.push(p);
    }
    hauberkBody.add(makeMesh('collar_brass_trim', makeTaperedTube(gorgetPts, 0.010 * S, 24, 8, { closed: true }), matTrim));

    // Front V-slit laced placket
    const frontNeckPt = torsoSpec.evalOuterSurfaceAt(L.neckY - 0.042 * S, 0, 0.006 * S);
    const frontPlacket = makeMesh('collar_front_placket', makeRoundedBox(0.056 * S, 0.095 * S, 0.018 * S, 0.006 * S, 2, 2.4), matLeather);
    frontPlacket.position.set(0, frontNeckPt[1], frontNeckPt[2]);
    hauberkBody.add(frontPlacket);
    for (const [idx, dy] of [-0.022 * S, 0.014 * S].entries()) {
        const lace = makeMesh(`collar_lace_${idx + 1}`, makeTaperedTube([[-0.018 * S, dy, 0.008 * S], [0.018 * S, dy + 0.004 * S, 0.008 * S]], 0.0045 * S, 6, 6), matTrim);
        lace.position.set(0, frontNeckPt[1], frontNeckPt[2]);
        hauberkBody.add(lace);
    }

    // Back nape guard & spine leather reinforcement strip (back_34 detail)
    const napePt = torsoSpec.evalOuterSurfaceAt(L.neckY - 0.016 * S, Math.PI, 0.008 * S);
    const napeGuard = makeMesh('collar_nape_guard', makeCurvedPatch(0.14 * S, 0.065 * S, 0.014 * S, -1.6, 0.4, { segX: 8, segY: 4, oval: 0.75 }), matLeather);
    napeGuard.position.set(0, napePt[1], napePt[2]);
    napeGuard.rotation.y = Math.PI;
    hauberkBody.add(napeGuard);

    const spinePts = [];
    for (let i = 0; i <= 6; i++) {
        const y = L.waistY + (i / 6) * (L.neckY - L.waistY - 0.02 * S);
        spinePts.push(torsoSpec.evalOuterSurfaceAt(y, Math.PI, 0.008 * S));
    }
    const backSpineStrap = markNamedPart(makeMesh('back_spine_strap', makeTaperedTube(spinePts, 0.016 * S, 12, 8, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, -1] }), matLeather));
    hauberkBody.add(backSpineStrap);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const backAnchor = torsoSpec.evalOuterSurfaceAt(L.shoulderY - 0.05 * S, Math.PI + sgn * 0.36, 0.012 * S);
        const loop = makeMesh(`back_cloak_loop_${idx + 1}`, makeRoundedBox(0.028 * S, 0.036 * S, 0.016 * S, 0.005 * S, 2, 2.3), matLeather);
        loop.position.set(backAnchor[0], backAnchor[1], backAnchor[2]);
        const ring = makeMesh(`back_cloak_ring_${idx + 1}`, new THREE.TorusGeometry(L.rRing * 0.72, 0.0045 * S, 6, 12), matTrim);
        ring.position.set(backAnchor[0], backAnchor[1] - 0.014 * S, backAnchor[2] - 0.006 * S);
        hauberkBody.add(loop, ring);
    }

    // 3. Half-Length Chainmail Sleeves & Rolled Gambeson Cuffs
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shAnchor = torsoSpec.evalOuterSurfaceAt(L.shoulderY - 0.015 * S, sgn * Math.PI * 0.5, -0.025 * S);
        const endPt = [shAnchor[0] + sgn * L.sleeveLen * 0.86, shAnchor[1] - L.sleeveLen * 0.52, shAnchor[2] + 0.01 * S];
        const midPt = [(shAnchor[0] + endPt[0]) * 0.5, (shAnchor[1] + endPt[1]) * 0.5 + 0.012 * S, shAnchor[2] + 0.006 * S];

        const sleeveGeo = makeLoftSurface([shAnchor, midPt, endPt], [
            { t: 0, profile: 'circle', scaleX: L.rSleeveTop * 1.04, scaleY: L.rSleeveTop * 0.94 },
            { t: 0.55, profile: 'circle', scaleX: (L.rSleeveTop + L.rSleeveBot) * 0.5, scaleY: (L.rSleeveTop + L.rSleeveBot) * 0.48 },
            { t: 1, profile: 'circle', scaleX: L.rSleeveBot, scaleY: L.rSleeveBot * 0.96 }
        ], { tubularSeg: 10, radialSeg: 14, smoothCapNormals: true });
        const sleeveMesh = markNamedPart(makeMesh(`chainmail_sleeve_${side}`, sleeveGeo, matMail));
        hauberkBody.add(sleeveMesh);

        const cuffDir = new THREE.Vector3(endPt[0] - midPt[0], endPt[1] - midPt[1], endPt[2] - midPt[2]).normalize();
        const cuffQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), cuffDir);

        const trimCuff = makeMesh(`sleeve_brass_trim_${side}`, new THREE.TorusGeometry(L.rSleeveBot * 0.98, 0.009 * S, 8, 16), matTrim);
        trimCuff.position.set(endPt[0] - cuffDir.x * 0.008 * S, endPt[1] - cuffDir.y * 0.008 * S, endPt[2] - cuffDir.z * 0.008 * S);
        trimCuff.quaternion.copy(cuffQuat);
        trimCuff.rotateX(Math.PI * 0.5);
        hauberkBody.add(trimCuff);

        const padCuff = makeMesh(`sleeve_gambeson_cuff_${side}`, new THREE.TorusGeometry(L.rSleeveBot * 0.88, 0.012 * S, 8, 16), matGambeson);
        padCuff.position.set(endPt[0] + cuffDir.x * 0.008 * S, endPt[1] + cuffDir.y * 0.008 * S, endPt[2] + cuffDir.z * 0.008 * S);
        padCuff.quaternion.copy(cuffQuat);
        padCuff.rotateX(Math.PI * 0.5);
        hauberkBody.add(padCuff);

        addCollider({
            name: `col_sleeve_${side}`, type: 'box', parentNode: animGroup,
            center: [midPt[0], midPt[1] + L.bodyBaseY, midPt[2]],
            rot: [0, 0, -sgn * 0.52],
            halfExtents: [L.sleeveLen * 0.52, L.rSleeveTop * 0.95, L.rSleeveTop * 0.95],
            layer: 'equipment'
        });
    }

    // 4. Split Medieval Riding Mail Skirt (Front Split + Back Split + Side Hip Gussets)
    const outerWaist = torsoSpec.evalOuterAtY(L.skirtStartY, 0.004 * S);
    const skirtPanels = [
        { name: 'skirt_front_l', x: outerWaist.rx * 0.44, z: outerWaist.rz * 0.88, rotY: 0.24, w: outerWaist.rx * 0.92 },
        { name: 'skirt_front_r', x: -outerWaist.rx * 0.44, z: outerWaist.rz * 0.88, rotY: -0.24, w: outerWaist.rx * 0.92 },
        { name: 'skirt_back_l', x: outerWaist.rx * 0.44, z: -outerWaist.rz * 0.88, rotY: Math.PI - 0.24, w: outerWaist.rx * 0.92 },
        { name: 'skirt_back_r', x: -outerWaist.rx * 0.44, z: -outerWaist.rz * 0.88, rotY: Math.PI + 0.24, w: outerWaist.rx * 0.92 },
        { name: 'skirt_hip_l', x: outerWaist.rx * 0.98, z: 0, rotY: Math.PI * 0.5, w: outerWaist.rz * 1.48 },
        { name: 'skirt_hip_r', x: -outerWaist.rx * 0.98, z: 0, rotY: -Math.PI * 0.5, w: outerWaist.rz * 1.48 }
    ];

    for (const sp of skirtPanels) {
        const panelGeo = makeSubdividedSheet(sp.w, L.skirtH, 0.013 * S, {
            segX: 6, segY: 8, topWidthRatio: 0.94, bottomWidthRatio: 1.16,
            curveZ: 0.022 * S, wrapCurvX: 1.15, pleatAmp: 0.006 * S, pleatCount: 2, centered: false
        });
        const panelMesh = makeMesh(sp.name, panelGeo, matMail);
        panelMesh.position.set(sp.x, L.skirtStartY + 0.015 * S, sp.z);
        panelMesh.rotation.y = sp.rotY;
        hauberkBody.add(panelMesh);

        const hemTrimGeo = makeSubdividedSheet(sp.w * 1.14, 0.022 * S, 0.017 * S, {
            segX: 6, segY: 2, topWidthRatio: 0.98, bottomWidthRatio: 1.02,
            wrapCurvX: 1.10, centered: false
        });
        const hemTrim = makeMesh(`${sp.name}_trim`, hemTrimGeo, matTrim);
        hemTrim.position.set(sp.x, L.skirtStartY - L.skirtH + 0.028 * S, sp.z);
        hemTrim.rotation.y = sp.rotY;
        const fwdOffset = 0.022 * S;
        hemTrim.position.x += Math.sin(sp.rotY) * fwdOffset;
        hemTrim.position.z += Math.cos(sp.rotY) * fwdOffset;
        hauberkBody.add(hemTrim);
    }

    // 5. Articulated Shoulder Guards / Pauldrons (Zeroed Rest Pose + openAmount Offset Sink)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPivot = markNamedPart(mountPivotAtLocal(`pauldron_${side}_pivot`, animGroup, [
            sgn * (L.shoulderRx * 0.88),
            L.shoulderWorldY + 0.026 * S,
            0.004 * S
        ], {
            role: 'armor_pauldron', kind: 'rigid_pivot', order: 'XYZ',
            axes: ['z'], limitsDeg: { z: side === 'l' ? [-10, 45] : [-45, 10] }
        }));

        const pOffset = makeOffsetGroup(pPivot, `pauldron_${side}_offset`, {
            rot: [0, 0, sgn * openAmount * 0.34]
        });

        const basePadGeo = makeCurvedPatch(0.13 * S, 0.125 * S, 0.016 * S, 2.2, 1.6, { segX: 8, segY: 6, oval: 0.88 });
        const basePad = makeMesh(`pauldron_pad_${side}`, basePadGeo, pauldronsTier === 1 ? matLeather : matMail);
        basePad.position.set(sgn * 0.052 * S, -0.018 * S, 0);
        basePad.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.52);
        pOffset.add(basePad);

        const strap = makeMesh(`pauldron_strap_${side}`, makeRoundedBox(0.068 * S, 0.022 * S, 0.032 * S, 0.005 * S, 2, 2.3), matLeather);
        strap.position.set(sgn * 0.012 * S, 0.012 * S, 0);
        strap.rotation.z = -sgn * 0.22;
        pOffset.add(strap);

        if (pauldronsTier >= 2) {
            const copGeo = makeCurvedPatch(0.145 * S, 0.135 * S, 0.015 * S, 2.5, 1.9, { segX: 8, segY: 6, oval: 0.86 });
            const copMesh = makeMesh(`pauldron_cop_${side}`, copGeo, matTrim);
            copMesh.position.set(sgn * 0.062 * S, -0.010 * S, 0);
            copMesh.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.48);
            pOffset.add(copMesh);

            for (const [rIdx, rz] of [-0.032 * S, 0.032 * S].entries()) {
                const rivet = makeMesh(`pauldron_rivet_${side}_${rIdx + 1}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matMail);
                rivet.position.set(sgn * 0.072 * S, 0.008 * S, rz);
                pOffset.add(rivet);
            }
        }

        if (pauldronsTier >= 3) {
            const lameGeo = makeCurvedPatch(0.132 * S, 0.072 * S, 0.014 * S, 2.3, 1.2, { segX: 8, segY: 4, oval: 0.90 });
            const lameMesh = makeMesh(`pauldron_lame_${side}`, lameGeo, matMail);
            lameMesh.position.set(sgn * 0.095 * S, -0.075 * S, 0);
            lameMesh.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.72);
            pOffset.add(lameMesh);
        }
    }

    // 6. Hero Asymmetry: Cross-Chest Leather Baldric + Heraldic Chest Rondel + Energy Clasp Gem
    const baldricStart = torsoSpec.evalOuterSurfaceAt(L.shoulderY + 0.015 * S, 1.05, 0.012 * S);
    const baldricEnd = torsoSpec.evalOuterSurfaceAt(L.waistY, -1.25, 0.016 * S);
    const baldricGeo = makeTorsoConformedStrap(torsoSpec, baldricStart, baldricEnd, {
        mode: 'cross_chest', clearance: 0.036 * S, strapWidth: 0.044 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    const baldricMesh = markNamedPart(makeMesh('baldric_cross_strap', baldricGeo, matLeather));
    hauberkBody.add(baldricMesh);

    const rondelPt = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0.28, 0.022 * S);
    const rondelProfile = [
        [0, -0.008 * S], [L.rRondel, -0.008 * S], [L.rRondel * 1.04, 0.002 * S],
        [L.rRondel * 0.92, 0.010 * S], [0, 0.010 * S]
    ];
    const rondelMesh = markNamedPart(makeMesh('heraldic_chest_rondel', makeLatheProfile(rondelProfile, 20), matTrim));
    rondelMesh.position.set(rondelPt[0], rondelPt[1], rondelPt[2]);
    rondelMesh.rotation.set(Math.PI * 0.5, 0, -0.26);
    hauberkBody.add(rondelMesh);

    mountSurfaceDecal('heraldic_crest_decal', rondelMesh, decalCrest, [L.rRondel * 1.65, L.rRondel * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.54, -0.18, 0.034 * S);
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [
        coreAnchor[0], coreAnchor[1] + L.bodyBaseY, coreAnchor[2]
    ], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const claspSetting = makeMesh('baldric_clasp_setting', makeRoundedBox(0.044 * S, 0.044 * S, 0.014 * S, 0.008 * S, 2, 2.4), matTrim);
    claspSetting.position.set(0, 0, -0.006 * S);
    const claspGem = makeMesh('baldric_clasp_gem', makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)), matCore, false);
    claspGem.position.set(0, 0, 0.008 * S);
    corePivot.add(claspSetting, claspGem);

    // 7. Structure Knob (`hasBeltAndPouch`): Sword Belt, Brass Buckle, Hinged Belt Pouch, Dagger Frog & Skinned Waist Cord
    if (hasBeltAndPouch) {
        const beltGeo = makeConformedGarmentShell(torsoSpec, L.waistY - 0.030 * S, L.waistY + 0.030 * S, {
            segY: 4, segA: 28, overOuterGarment: true, clearance: 0.010 * S, thickness: 0.015 * S
        });
        const beltMesh = markNamedPart(makeMesh('waist_sword_belt', beltGeo, matLeather));
        hauberkBody.add(beltMesh);

        const bucklePt = torsoSpec.evalOuterSurfaceAt(L.waistY, 0, 0.018 * S);
        const buckleFrame = markNamedPart(makeMesh('belt_buckle_frame', makeRoundedBox(0.072 * S, 0.068 * S, 0.020 * S, 0.008 * S, 2, 2.4), matTrim));
        buckleFrame.position.set(0, bucklePt[1], bucklePt[2]);
        const buckleProng = makeMesh('belt_buckle_prong', makeRoundedBox(0.036 * S, 0.010 * S, 0.026 * S, 0.003 * S, 2, 2.2), matMail);
        buckleProng.position.set(0.004 * S, bucklePt[1], bucklePt[2] + 0.004 * S);
        const beltTongue = makeMesh('belt_tongue_end', makeRoundedBox(0.040 * S, 0.11 * S, 0.012 * S, 0.005 * S, 2, 2.3), matLeather);
        beltTongue.position.set(-0.048 * S, bucklePt[1] - 0.056 * S, bucklePt[2] + 0.002 * S);
        beltTongue.rotation.z = -0.14;
        hauberkBody.add(buckleFrame, buckleProng, beltTongue);

        // 6 chunky brass belt rivets around front, flanks & back
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + 0.52;
            const rp = torsoSpec.evalOuterSurfaceAt(L.waistY, ang, 0.015 * S);
            const rivet = makeMesh(`belt_rivet_${i + 1}`, new THREE.SphereGeometry(L.rRivet, 8, 6), matTrim);
            rivet.position.set(rp[0], rp[1], rp[2]);
            hauberkBody.add(rivet);
        }

        // Asymmetric Right-Hip Articulated Leather Pouch (-X)
        const pouchAnchor = torsoSpec.evalOuterSurfaceAt(L.waistY - 0.015 * S, -Math.PI * 0.48, 0.022 * S);
        const pouchGroup = makeGroup('hip_pouch_assembly');
        pouchGroup.position.set(pouchAnchor[0], pouchAnchor[1] + L.bodyBaseY, pouchAnchor[2]);
        pouchGroup.rotation.y = -Math.PI * 0.48;
        animGroup.add(pouchGroup);

        const pouchBody = markNamedPart(makeMesh('hip_pouch_body', makeRoundedBox(0.095 * S, 0.105 * S, 0.048 * S, 0.014 * S, 2, 2.5), matLeather));
        pouchBody.position.set(0, -0.058 * S, 0.020 * S);
        pouchGroup.add(pouchBody);

        for (const [lIdx, lx] of [-0.028 * S, 0.028 * S].entries()) {
            const loop = makeMesh(`hip_pouch_loop_${lIdx + 1}`, makeRoundedBox(0.018 * S, 0.045 * S, 0.022 * S, 0.004 * S, 2, 2.2), matLeather);
            loop.position.set(lx, 0.008 * S, 0.006 * S);
            pouchGroup.add(loop);
        }

        const pouchLidPivot = markNamedPart(mountPivotAtLocal('pouch_lid_pivot', pouchGroup, [0, -0.006 * S, 0.004 * S], {
            role: 'pouch_lid', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-95, 0] }
        }));
        const pouchLidOffset = makeOffsetGroup(pouchLidPivot, 'pouch_lid_offset', {
            rot: [-openAmount * 1.25, 0, 0]
        });
        const pouchFlap = makeMesh('hip_pouch_flap', makeRoundedBox(0.098 * S, 0.068 * S, 0.014 * S, 0.006 * S, 2, 2.4), matLeather);
        pouchFlap.position.set(0, -0.028 * S, 0.042 * S);
        const pouchClasp = makeMesh('hip_pouch_clasp', new THREE.SphereGeometry(L.rRivet * 1.25, 8, 6), matTrim);
        pouchClasp.position.set(0, -0.052 * S, 0.050 * S);
        pouchLidOffset.add(pouchFlap, pouchClasp);

        // Asymmetric Left-Hip Dagger Frog & Skinned Hanging Cord (+X)
        const frogPt = torsoSpec.evalOuterSurfaceAt(L.waistY - 0.012 * S, Math.PI * 0.46, 0.018 * S);
        const frogStrap = makeMesh('hip_frog_strap', makeRoundedBox(0.026 * S, 0.088 * S, 0.024 * S, 0.006 * S, 2, 2.3), matLeather);
        frogStrap.position.set(frogPt[0], frogPt[1] - 0.036 * S, frogPt[2]);
        const frogRing = makeMesh('hip_frog_ring', new THREE.TorusGeometry(L.rRing, 0.0055 * S, 8, 14), matTrim);
        frogRing.position.set(frogPt[0] + 0.010 * S, frogPt[1] - 0.072 * S, frogPt[2] + 0.008 * S);
        frogRing.rotation.y = Math.PI * 0.45;
        hauberkBody.add(frogStrap, frogRing);

        const tasselOrigin = [frogPt[0] + 0.006 * S, frogPt[1] + L.bodyBaseY - 0.078 * S, frogPt[2] + 0.018 * S];
        const tasselPivot = markNamedPart(mountPivotAtLocal('tassel_pivot', animGroup, tasselOrigin, {
            role: 'cloth_chain', kind: 'rigid_pivot', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-25, 25] }
        }));
        const swayJitter = (rand() - 0.5) * 0.010 * S;
        const tasselPts = [
            [0, 0, 0],
            [0.014 * S + swayJitter, -0.065 * S, 0.012 * S],
            [0.022 * S, -0.135 * S, 0.006 * S],
            [0.016 * S - swayJitter, -0.195 * S, 0.018 * S]
        ];
        const tasselRig = makeSkinnedTube('waist_leather_tassel', tasselPts, [0.009 * S, 0.008 * S, 0.010 * S, 0.005 * S], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 10, radialSeg: 8
        });
        for (const bone of tasselRig.bones) {
            registerJoint(bone, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-25, 25] } });
        }
    }

    // 8. Standard Sockets & Analytical Colliders
    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'cape_gear' });
    addSocket('hip_sheath_l', animGroup, [L.waistRx + 0.052 * S, L.waistWorldY - 0.03 * S, 0.02 * S], [0, 0, 0], { accepts: ['weapon_melee'] });
    addSocket('belt_pouch_r', animGroup, [-(L.waistRx + 0.062 * S), L.waistWorldY - 0.03 * S, 0.02 * S], [0, 0, 0], { accepts: ['pickup', 'tome'] });

    addAutoCollider([mailTorsoMesh, gambesonMesh], { name: 'col_hauberk_torso', type: 'capsule', parentNode: animGroup, pad: 0.015 * S, layer: 'equipment' });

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