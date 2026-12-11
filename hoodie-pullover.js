// Asset: hoodie_pullover | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Archetype: wearable_accessory | RigClass: static_wearables | Shading: hybrid

export const meta = {
    id: 'hoodie_pullover',
    name: 'Cozy Pullover Hoodie',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'hinge_mechanism',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'attach_root', clearanceRadius: 0.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wearable_cloth', 'cosmetic_customization', 'hair_occlusion'],
    sceneTags: ['wearable', 'hoodie', 'cosmetic', 'casual', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'heather_grey', options: ['heather_grey', 'pastel_peach', 'neon_cyberpunk'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fitClearance: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 },
        hoodState: { type: 'select', group: 'structure', default: 'up', options: ['up', 'down'] },
        hasDrawstrings: { type: 'boolean', group: 'structure', default: true },
        pocketType: { type: 'select', group: 'structure', default: 'kangaroo', options: ['kangaroo', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Cozy Heather Grey', values: { colorway: 'heather_grey', accentColor: '', fitClearance: 1.0, hoodState: 'up', hasDrawstrings: true, pocketType: 'kangaroo', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Peach Crop', values: { colorway: 'pastel_peach', accentColor: '', fitClearance: 0.90, hoodState: 'down', hasDrawstrings: false, pocketType: 'none', nightMode: false, scale: 0.90 } },
        grand_max: { label: 'Over-Sized Streetwear', values: { colorway: 'heather_grey', accentColor: '', fitClearance: 1.15, hoodState: 'up', hasDrawstrings: true, pocketType: 'kangaroo', nightMode: false, scale: 1.10 } },
        night_or_state: { label: 'Cyberpunk Neon Stalker', values: { colorway: 'neon_cyberpunk', accentColor: '#00E5FF', fitClearance: 1.05, hoodState: 'up', hasDrawstrings: true, pocketType: 'kangaroo', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Casual Sleek Off-Hood', values: { colorway: 'pastel_peach', accentColor: '#FF9E2C', fitClearance: 0.95, hoodState: 'down', hasDrawstrings: true, pocketType: 'kangaroo', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['joggers_athletic', 'streetwear_sneakers', 'beanie_cozy', 'messenger_bag'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeOffsetGroup,
        evalWearableClearance, makeHoodShell, makeConformedGarmentShell,
        makeTaperedTube, registerStyleUpdater, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['heather_grey', 'pastel_peach', 'neon_cyberpunk'], 'heather_grey');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fitClearance = clamp(options.fitClearance, 0.90, 1.15, 1.0);
    const hoodState = pick(options.hoodState, ['up', 'down'], 'up');
    const hasDrawstrings = options.hasDrawstrings !== undefined ? Boolean(options.hasDrawstrings) : true;
    const pocketType = pick(options.pocketType, ['kangaroo', 'none'], 'kangaroo');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, fitClearance, hoodState, hasDrawstrings, pocketType, nightMode, scale: S });

    const PALETTES = {
        heather_grey: { cloth: '#8E99A8', trim: '#525964', accent: '#EEF5FB', glow: '#EEF5FB' },
        pastel_peach: { cloth: '#F4C6A8', trim: '#6E4726', accent: '#FFF6E5', glow: '#FF8A80' },
        neon_cyberpunk: { cloth: '#2E333B', trim: '#1F2430', accent: '#00E5FF', glow: '#FF3B6B' }
    };

    const pal = PALETTES[colorway] || PALETTES.heather_grey;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * fitClearance,
        torsoD: 0.24 * S * fitClearance,
        neckOffset: 0.45 * S,
        armHoleY: 0.37 * S,
        waistY: 0.08 * S,
        shoulderHalfW: 0.195 * S * fitClearance,
        cuffW: 0.065 * S,
        cuffD: 0.055 * S,
        pocketW: 0.18 * S,
        pocketH: 0.12 * S,
        pocketD: 0.045 * S,
        drawstringLen: 0.18 * S
    });

    const matCloth = makeMat('mat_hoodie_cloth', 'cloth_accent', {
        color: pal.cloth,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'cloth_fold',
        aoBottom: 0.65
    });

    const matTrim = makeMat('mat_hoodie_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.78,
        metalness: 0.03,
        microKind: 'cloth_fold'
    });

    const matAccent = makeMat('mat_hoodie_accent', 'primary_surface', {
        color: pal.accent,
        roughness: 0.70,
        metalness: 0.05
    });

    const matNeon = makeMat('mat_hoodie_neon', 'emissive_core', {
        color: glowHex,
        roughness: 0.15,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.50 : 0.20,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.50,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.heather_grey;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hoodie_cloth) matByName.mat_hoodie_cloth.color.set(p.cloth);
        if (matByName.mat_hoodie_trim) matByName.mat_hoodie_trim.color.set(p.trim);
        if (matByName.mat_hoodie_accent) matByName.mat_hoodie_accent.color.set(p.accent);
        if (matByName.mat_hoodie_neon) {
            matByName.mat_hoodie_neon.color.set(g);
            setDayEmissive(matByName.mat_hoodie_neon, g, 0.20);
            setNightEmissive(matByName.mat_hoodie_neon, g, 1.50);
        }
    });

    const clr = evalWearableClearance('helmet', { headH: L.headH, fitClearance: 1.05, hairVolume: 1.0 });

    const hoodieRoot = makeOffsetGroup(animGroup, 'hoodie_attachment_root');

    const bodyGroup = makeOffsetGroup(hoodieRoot, 'hoodie_body_group');
    const torsoMockSpec = {
        height: L.torsoH,
        chestRx: L.torsoW * 0.50,
        chestRz: L.torsoD * 0.50,
        evalAtY: (y) => {
            const t = y / L.torsoH;
            return {
                y,
                rx: L.torsoW * 0.50 * (1.0 + (1.0 - t) * 0.12),
                rz: L.torsoD * 0.50 * (1.0 + (1.0 - t) * 0.08),
                cz: 0
            };
        }
    };

    const mainBodyGeo = makeConformedGarmentShell(torsoMockSpec, L.waistY, L.torsoH * 0.98, {
        clearance: 0.015 * S,
        thickness: 0.014 * S,
        hemFlare: 0.012 * S
    });
    const mainBodyMesh = makeMesh('hoodie_body', mainBodyGeo, matCloth);
    bodyGroup.add(mainBodyMesh);
    mainBodyGeo.dispose();

    const waistbandGeo = makeConformedGarmentShell(torsoMockSpec, L.waistY - 0.03 * S, L.waistY + 0.02 * S, {
        clearance: 0.016 * S,
        thickness: 0.016 * S,
        overOuterGarment: true
    });
    const waistbandMesh = makeMesh('hoodie_waistband', waistbandGeo, matTrim);
    bodyGroup.add(waistbandMesh);
    waistbandGeo.dispose();

    const collarGeo = makeConformedGarmentShell(torsoMockSpec, L.torsoH * 0.92, L.torsoH + 0.03 * S, {
        clearance: 0.018 * S,
        thickness: 0.016 * S,
        hemFlare: 0.024 * S
    });
    const collarMesh = makeMesh('hoodie_collar', collarGeo, matCloth);
    bodyGroup.add(collarMesh);
    collarGeo.dispose();

    if (pocketType === 'kangaroo') {
        const pocketGeo = makeRoundedBox(L.pocketW, L.pocketH, L.pocketD, 0.016 * S, 2, 2.5);
        const pocketMesh = makeMesh('hoodie_kangaroo_pocket', pocketGeo, matCloth);
        pocketMesh.position.set(0, L.waistY + L.pocketH * 0.55, L.torsoD * 0.50 + 0.012 * S);
        pocketMesh.rotation.x = 0.08;
        bodyGroup.add(pocketMesh);
        pocketGeo.dispose();

        const pocketTrimGeo = makeRoundedBox(L.pocketW * 1.04, 0.018 * S, L.pocketD * 1.10, 0.006 * S, 2, 2.0);
        const pocketTrimTop = makeMesh('hoodie_pocket_trim_top', pocketTrimGeo, matTrim);
        pocketTrimTop.position.set(0, L.waistY + L.pocketH * 1.05, L.torsoD * 0.50 + 0.018 * S);
        pocketTrimTop.rotation.x = 0.08;
        bodyGroup.add(pocketTrimTop);
        pocketTrimGeo.dispose();
    }

    const drawstringAnchorY = L.torsoH * 0.94;
    const drawstringAnchorZ = L.torsoD * 0.50 + 0.018 * S;

    if (hasDrawstrings) {
        for (const sgn of [-1, 1]) {
            const dsPoints = [
                [sgn * 0.035 * S, drawstringAnchorY, drawstringAnchorZ],
                [sgn * 0.040 * S, drawstringAnchorY - L.drawstringLen * 0.40, drawstringAnchorZ + 0.02 * S],
                [sgn * 0.045 * S, drawstringAnchorY - L.drawstringLen, drawstringAnchorZ + 0.015 * S]
            ].map(pt => new THREE.Vector3(...pt));

            const dsGeo = makeTaperedTube(dsPoints, [0.006 * S, 0.005 * S, 0.004 * S], 6, 6, { profile: 'round' });
            const dsMesh = makeMesh(`drawstring_${sgn > 0 ? 'l' : 'r'}`, dsGeo, matAccent);
            bodyGroup.add(dsMesh);
            dsGeo.dispose();

            const tipPoints = [
                [sgn * 0.045 * S, drawstringAnchorY - L.drawstringLen, drawstringAnchorZ + 0.015 * S],
                [sgn * 0.046 * S, drawstringAnchorY - L.drawstringLen - 0.018 * S, drawstringAnchorZ + 0.014 * S]
            ].map(pt => new THREE.Vector3(...pt));

            const tipGeo = makeTaperedTube(tipPoints, [0.007 * S, 0.006 * S], 4, 6, { profile: 'round' });
            const tipMesh = makeMesh(`drawstring_tip_${sgn > 0 ? 'l' : 'r'}`, tipGeo, matNeon);
            bodyGroup.add(tipMesh);
            tipGeo.dispose();
        }
    }

    const hoodGroup = makeOffsetGroup(hoodieRoot, 'hood_rig_group');

    if (hoodState === 'up') {
        const hoodShellGeo = makeHoodShell(L.headH, {
            style: 'mage_deep',
            expand: 0.025 * S,
            crownExpand: 0.035 * S,
            sideExpand: 0.025 * S,
            backExpand: 0.030 * S,
            wallThick: 0.014 * S,
            faceOpenHalfWDeg: 54,
            faceTopElevDeg: 42,
            faceBotElevDeg: -35,
            rimBevel: 0.008 * S,
            browPeak: 0.02 * S,
            neckDrapeDrop: 0.06 * S
        });
        const hoodMesh = makeMesh('hood_up_shell', hoodShellGeo, matCloth);
        hoodMesh.position.set(0, L.neckOffset + L.headH * 0.46, 0);
        hoodGroup.add(hoodMesh);
        hoodShellGeo.dispose();

        const hoodRimGeo = makeHoodShell(L.headH, {
            style: 'mage_deep',
            expand: 0.028 * S,
            crownExpand: 0.038 * S,
            sideExpand: 0.028 * S,
            backExpand: 0.012 * S,
            wallThick: 0.016 * S,
            faceOpenHalfWDeg: 52,
            faceTopElevDeg: 40,
            faceBotElevDeg: -32,
            rimBevel: 0.012 * S,
            browPeak: 0.024 * S
        });
        const hoodRimMesh = makeMesh('hood_up_rim', hoodRimGeo, matTrim);
        hoodRimMesh.position.set(0, L.neckOffset + L.headH * 0.46, 0);
        hoodGroup.add(hoodRimMesh);
        hoodRimGeo.dispose();

        if (colorway === 'neon_cyberpunk') {
            const neonStripePoints = [];
            for (let deg = -90; deg <= 90; deg += 15) {
                const rad = (deg * Math.PI) / 180;
                neonStripePoints.push(new THREE.Vector3(
                    0,
                    L.neckOffset + L.headH * 0.46 + Math.sin(rad) * L.headH * 0.54,
                    -Math.cos(rad) * L.headH * 0.54 - 0.02 * S
                ));
            }
            const stripeGeo = makeTaperedTube(neonStripePoints, 0.005 * S, 12, 5, { profile: 'd_trim' });
            const stripeMesh = makeMesh('hood_neon_stripe', stripeGeo, matNeon);
            hoodGroup.add(stripeMesh);
            stripeGeo.dispose();
        }
    } else {
        const collapsedHoodGeo = makeRoundedBox(L.torsoW * 0.94, 0.15 * S, L.torsoD * 0.88, 0.032 * S, 3, 2.2);
        const collapsedHood = makeMesh('hood_down_fold', collapsedHoodGeo, matCloth);
        collapsedHood.position.set(0, L.torsoH + 0.01 * S, -L.torsoD * 0.40);
        collapsedHood.rotation.x = -0.45;
        hoodGroup.add(collapsedHood);
        collapsedHoodGeo.dispose();

        const collarBackRimGeo = makeRoundedBox(L.torsoW * 0.86, 0.04 * S, L.torsoD * 0.28, 0.012 * S, 2, 2.0);
        const collarBackRim = makeMesh('hood_down_collar_rim', collarBackRimGeo, matTrim);
        collarBackRim.position.set(0, L.torsoH + 0.08 * S, -L.torsoD * 0.30);
        collarBackRim.rotation.x = -0.45;
        hoodGroup.add(collarBackRim);
        collarBackRimGeo.dispose();
    }

    addSocket('attach_root', hoodieRoot, [0, 0, 0], [0, 0, 0], {
        accepts: ['wearable_torso', 'character_attachment'],
        provides: 'helmet',
        hairOcclusion: hoodState === 'up' ? 'flatten_crown' : 'none'
    });

    addAutoCollider(animGroup, { name: 'col_hoodie_body', type: 'capsule', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            torsoHeight: Number(L.torsoH.toFixed(4)),
            shoulderSpan: Number((L.shoulderHalfW * 2).toFixed(4)),
            hoodHeight: Number((L.headH + L.neckOffset).toFixed(4))
        }
    });
}