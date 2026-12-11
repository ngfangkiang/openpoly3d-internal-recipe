// Asset: ui_gift_box_icon | Pack: ui_3d_icons | OpenPoly3D V1.0 Recipe
// Commercial 3D Gift Icon showcase with G2 rounded box, sculpted satin bow, hanging tag, pedestal plaque & orbiting reward gems.

export const meta = {
    id: 'ui_gift_box_icon',
    name: '3D Reward Gift Icon',
    pack: 'ui_3d_icons',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'orbital_icon', 'reward_gift'],
    sceneTags: ['ui', 'icon', 'gift', 'reward', 'box', 'ribbon', 'showcase', 'saas', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'festive_crimson', options: ['festive_crimson', 'saas_cobalt', 'mint_vip', 'royal_plum'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        boxDepthRatio: { type: 'number', group: 'proportion', default: 0.92, min: 0.76, max: 1.04, step: 0.04 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        orbitCount: { type: 'number', group: 'structure', default: 3, min: 0, max: 4, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Gold Gift', values: { colorway: 'festive_crimson', accentColor: '', boxDepthRatio: 0.92, hasPedestal: true, orbitCount: 3, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Floating Minimal Icon', values: { colorway: 'mint_vip', accentColor: '', boxDepthRatio: 0.80, hasPedestal: false, orbitCount: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Reward', values: { colorway: 'royal_plum', accentColor: '#FF9E2C', boxDepthRatio: 1.00, hasPedestal: true, orbitCount: 4, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Glow Bonus', values: { colorway: 'saas_cobalt', accentColor: '#00E5FF', boxDepthRatio: 0.92, hasPedestal: true, orbitCount: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Floating Orbit Bonus', values: { colorway: 'saas_cobalt', accentColor: '#FF3B6B', boxDepthRatio: 0.88, hasPedestal: false, orbitCount: 3, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['ui_trophy_badge_icon', 'ui_coin_stack_icon', 'ui_shopping_bag_icon', 'ui_notification_bell_icon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['festive_crimson', 'saas_cobalt', 'mint_vip', 'royal_plum'], 'festive_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const boxDepthRatio = clamp(options.boxDepthRatio, 0.76, 1.04, 0.92);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const orbitCount = clampInt(options.orbitCount, 0, 4, 3);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, boxDepthRatio, hasPedestal, orbitCount, nightMode, scale: S });

    const PALETTES = {
        festive_crimson: { box: '#C93B4B', ribbon: '#D4A24C', metal: '#E6BD6A', plinth: '#262A34', tag: '#FFF6E5', glow: '#FF9E2C' },
        saas_cobalt: { box: '#2F6FD6', ribbon: '#EEF5FB', metal: '#B8C4D0', plinth: '#1E2430', tag: '#FFF6E5', glow: '#00E5FF' },
        mint_vip: { box: '#3B8C5A', ribbon: '#FFF6E5', metal: '#D4A24C', plinth: '#232C2A', tag: '#FFF6E5', glow: '#56E39F' },
        royal_plum: { box: '#683B9C', ribbon: '#D4A24C', metal: '#F0C86E', plinth: '#241E2E', tag: '#FFF6E5', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.festive_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const boxW = 0.62 * S;
    const boxH = 0.46 * S;
    const boxD = boxW * boxDepthRatio;
    const lidW = boxW + 0.065 * S;
    const lidH = 0.155 * S;
    const lidD = boxD + 0.065 * S;
    const plinthH = 0.14 * S;
    const riserH = 0.042 * S;
    const boxBaseY = hasPedestal ? (plinthH + riserH) : 0;
    const lidGap = 0.022 * S;
    const boxCenterY = boxBaseY + boxH * 0.5;
    const lidCenterY = boxBaseY + boxH + lidGap + lidH * 0.5;
    const lidTopY = boxBaseY + boxH + lidGap + lidH;
    const bowCenterY = lidTopY + 0.044 * S;
    const coreY = bowCenterY + 0.255 * S;

    const L = strictLayout({
        S,
        plinthW: 0.78 * S,
        plinthH,
        plinthD: 0.66 * S,
        riserH,
        boxBaseY,
        boxW,
        boxH,
        boxD,
        lidW,
        lidH,
        lidD,
        lidGap,
        ribW: 0.125 * S,
        boxCenterY,
        lidCenterY,
        lidTopY,
        bowCenterY,
        coreY,
        orbitCenterY: boxBaseY + (boxH + lidGap + lidH) * 0.58,
        rOrbit: 0.56 * S,
        rSeal: 0.072 * S,
        rGem: 0.056 * S,
        rCore: 0.105 * S,
        rStud: 0.017 * S,
        topClearY: coreY + 0.17 * S
    });

    const matBox = makeMat('mat_gift_box', 'primary_surface', {
        color: pal.box, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.58, hdrClearcoatRoughness: 0.18
    });
    const matRibbon = makeMat('mat_gift_ribbon', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.28, metalness: 0.18, hdrClearcoat: 0.42, microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_gift_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
    });
    const matPlinth = makeMat('mat_gift_plinth', 'secondary_trim', {
        color: pal.plinth, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
    });
    const matTag = makeMat('mat_gift_tag', 'wood_natural', {
        color: pal.tag, roughness: 0.78, metalness: 0.02
    });
    const matGlow = makeMat('mat_gift_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.festive_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_gift_box) matByName.mat_gift_box.color.set(p.box);
        if (matByName.mat_gift_ribbon) matByName.mat_gift_ribbon.color.set(p.ribbon);
        if (matByName.mat_gift_metal) matByName.mat_gift_metal.color.set(p.metal);
        if (matByName.mat_gift_plinth) matByName.mat_gift_plinth.color.set(p.plinth);
        if (matByName.mat_gift_glow) {
            matByName.mat_gift_glow.color.set(g);
            setDayEmissive(matByName.mat_gift_glow, g, 0.38);
            setNightEmissive(matByName.mat_gift_glow, g, 1.55);
        }
    });

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.036 * S, 3, 2.6), matPlinth));
        plinth.position.set(0, L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`showcase_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.39), 0.013 * S, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const riserCollar = markNamedPart(makeMesh('showcase_riser_collar', makeRoundedBox(L.boxW * 0.84, L.riserH + 0.024 * S, L.boxD * 0.84, 0.020 * S, 2, 2.55), matMetal));
        riserCollar.position.set(0, L.plinthH + L.riserH * 0.5, 0);
        animGroup.add(riserCollar);

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.34 * S, 0.092 * S, 0.044 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_gift_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#131720';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'left';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('GIFT REWARD', 42, h * 0.42, w - 130);
            ctx2d.fillStyle = glowHex;
            ctx2d.fillRect(42, h * 0.68, w * 0.48, 14);
            ctx2d.fillStyle = pal.metal;
            ctx2d.beginPath();
            ctx2d.arc(w - 60, h * 0.5, 22, 0, Math.PI * 2);
            ctx2d.fill();
        }, {
            width: 512, height: 160,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.29 * S, 0.066 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });
    }

    const boxBody = markNamedPart(makeMesh('gift_box_body', makeRoundedBox(L.boxW, L.boxH, L.boxD, 0.055 * S, 3, 2.6), matBox));
    boxBody.position.set(0, L.boxCenterY, 0);
    animGroup.add(boxBody);

    const panelD = 0.036 * S;
    const panelRecess = 0.018 * S;
    const frontRecess = makeMesh('gift_front_recess', makeRecessedPanel(L.boxW * 0.72, L.boxH * 0.58, panelD, 0.026 * S, panelRecess, 0.006 * S), matPlinth);
    frontRecess.position.set(0, L.boxCenterY, L.boxD * 0.5 + panelRecess + 0.006 * S - panelD * 0.5);
    const rearRecess = makeMesh('gift_rear_recess', makeRecessedPanel(L.boxW * 0.66, L.boxH * 0.52, panelD, 0.026 * S, panelRecess, 0.006 * S), matPlinth);
    rearRecess.rotation.y = Math.PI;
    rearRecess.position.set(0, L.boxCenterY, -(L.boxD * 0.5 + panelRecess + 0.006 * S - panelD * 0.5));
    animGroup.add(frontRecess, rearRecess);

    const glowSeam = markNamedPart(makeMesh('gift_glow_seam', makeRoundedBox(L.boxW * 0.90, L.lidGap + 0.055 * S, L.boxD * 0.90, 0.024 * S, 2, 2.5), matGlow, false));
    glowSeam.position.set(0, L.boxBaseY + L.boxH + L.lidGap * 0.5, 0);
    animGroup.add(glowSeam);

    const ribbonBoxX = markNamedPart(makeMesh('gift_ribbon_wrap_x', makeRoundedBox(L.ribW, L.boxH + 0.004 * S, L.boxD + 0.056 * S, 0.018 * S, 2, 2.55), matRibbon));
    ribbonBoxX.position.set(0, L.boxCenterY, 0);
    const ribbonBoxZ = markNamedPart(makeMesh('gift_ribbon_wrap_z', makeRoundedBox(L.boxW + 0.028 * S, L.boxH - 0.012 * S, L.ribW, 0.018 * S, 2, 2.55), matRibbon));
    ribbonBoxZ.position.set(0, L.boxCenterY, 0);
    animGroup.add(ribbonBoxX, ribbonBoxZ);

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const cornerStud = makeMesh(`gift_corner_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matMetal);
            cornerStud.position.set(sx * (L.boxW * 0.44), L.boxBaseY + 0.065 * S, sz * (L.boxD * 0.44));
            animGroup.add(cornerStud);
        }
    }
    studGeo.dispose();

    const lidCap = markNamedPart(makeMesh('gift_lid_cap', makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.044 * S, 3, 2.6), matBox));
    lidCap.position.set(0, L.lidCenterY, 0);
    const ribbonLidX = makeMesh('gift_lid_ribbon_x', makeRoundedBox(L.ribW * 1.04, L.lidH + 0.024 * S, L.lidD + 0.026 * S, 0.018 * S, 2, 2.55), matRibbon);
    ribbonLidX.position.set(0, L.lidCenterY, 0);
    const ribbonLidZ = makeMesh('gift_lid_ribbon_z', makeRoundedBox(L.lidW + 0.026 * S, L.lidH + 0.012 * S, L.ribW * 1.04, 0.018 * S, 2, 2.55), matRibbon);
    ribbonLidZ.position.set(0, L.lidCenterY, 0);
    animGroup.add(lidCap, ribbonLidX, ribbonLidZ);

    const claspGeo = makeRoundedBox(0.052 * S, 0.040 * S, 0.032 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
        const lidClasp = makeMesh(`gift_lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matMetal);
        lidClasp.position.set(sx * (L.lidW * 0.34), L.lidCenterY - L.lidH * 0.30, L.lidD * 0.5 + 0.008 * S);
        animGroup.add(lidClasp);

        const rearClasp = makeMesh(`gift_rear_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matMetal);
        rearClasp.position.set(sx * (L.lidW * 0.34), L.lidCenterY - L.lidH * 0.30, -(L.lidD * 0.5 + 0.008 * S));
        animGroup.add(rearClasp);
    }
    claspGeo.dispose();

    const bowKnot = markNamedPart(makeMesh('gift_bow_knot', makeRoundedBox(0.14 * S, 0.105 * S, 0.13 * S, 0.040 * S, 3, 2.6), matRibbon));
    bowKnot.position.set(0, L.bowCenterY, 0);
    animGroup.add(bowKnot);

    const loopAnglesDeg = [26, 154, -26, -154];
    for (let i = 0; i < loopAnglesDeg.length; i++) {
        const ang = (loopAnglesDeg[i] + (rand() - 0.5) * 4) * Math.PI / 180;
        const dx = Math.cos(ang);
        const dz = Math.sin(ang);
        const reach = (i < 2 ? 0.265 : 0.245) * S;
        const peakH = (i < 2 ? 0.155 : 0.142) * S;
        const pts = [
            [0, L.bowCenterY - 0.012 * S, 0],
            [dx * reach * 0.36, L.bowCenterY + peakH * 0.85, dz * reach * 0.36],
            [dx * reach * 0.88, L.bowCenterY + peakH, dz * reach * 0.88],
            [dx * reach * 1.02, L.bowCenterY + peakH * 0.28, dz * reach * 1.02],
            [dx * reach * 0.56, L.bowCenterY - 0.018 * S, dz * reach * 0.56],
            [0, L.bowCenterY - 0.018 * S, 0]
        ];
        const radii = [0.022 * S, 0.044 * S, 0.056 * S, 0.050 * S, 0.036 * S, 0.020 * S];
        const loopGeo = makeTaperedTube(pts, radii, 14, 8, { profile: 'ribbon', aspect: 0.34, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh(`gift_bow_loop_${i + 1}`, loopGeo, matRibbon)));
    }

    const tailSpecs = [
        { name: 'gift_bow_tail_l', sx: 1, reachX: 0.23 * S, dropY: 0.055 * S, reachZ: L.lidD * 0.5 + 0.022 * S },
        { name: 'gift_bow_tail_r', sx: -1, reachX: 0.19 * S, dropY: 0.035 * S, reachZ: L.lidD * 0.5 + 0.018 * S }
    ];
    for (const t of tailSpecs) {
        const tailPts = [
            [0, L.bowCenterY - 0.010 * S, 0],
            [t.sx * t.reachX * 0.45, L.lidTopY + 0.036 * S, t.reachZ * 0.42],
            [t.sx * t.reachX * 0.82, L.lidTopY + 0.016 * S, t.reachZ * 0.82],
            [t.sx * t.reachX, L.lidTopY - t.dropY, t.reachZ]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.024 * S, 0.038 * S, 0.044 * S, 0.034 * S], 10, 8, { profile: 'ribbon', aspect: 0.32, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(t.name, tailGeo, matRibbon));
    }

    const sealGeo = makeLatheProfile([
        [0, 0], [L.rSeal, 0], [L.rSeal, 0.014 * S], [L.rSeal * 0.86, 0.024 * S], [0, 0.024 * S]
    ], 18);
    const sealMedallion = markNamedPart(makeMesh('gift_seal_medallion', sealGeo, matMetal));
    sealMedallion.rotation.x = Math.PI * 0.5;
    sealMedallion.position.set(0, L.boxCenterY, L.boxD * 0.5 + 0.026 * S);
    animGroup.add(sealMedallion);

    const matSealDecal = makeCanvasDecal('mat_gift_seal_decal', (ctx2d, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx2d.fillStyle = '#1B202C';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        for (let k = 0; k < 10; k++) {
            const a = (k * Math.PI) / 5 - Math.PI * 0.5;
            const r = (k % 2 === 0 ? w * 0.28 : w * 0.13);
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (k === 0) ctx2d.moveTo(px, py);
            else ctx2d.lineTo(px, py);
        }
        ctx2d.closePath();
        ctx2d.fill();
    }, {
        width: 256, height: 256, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('gift_seal_face', sealMedallion, matSealDecal, [L.rSeal * 1.62, L.rSeal * 1.62], { face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup });

    const tagGroup = new THREE.Group();
    tagGroup.name = 'gift_tag_assembly';
    tagGroup.position.set(L.lidW * 0.38, L.lidCenterY - 0.02 * S, L.lidD * 0.5 + 0.014 * S);
    tagGroup.rotation.set(0.08, 0.26, -0.22);
    animGroup.add(tagGroup);

    const tagRing = makeMesh('gift_tag_ring', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12), matMetal);
    tagRing.position.set(0, 0.068 * S, 0);
    const tagCard = markNamedPart(makeMesh('gift_tag_card', makeRoundedBox(0.145 * S, 0.105 * S, 0.016 * S, 0.012 * S, 2, 2.5), matTag));
    tagCard.position.set(0.02 * S, 0.005 * S, 0.004 * S);
    tagGroup.add(tagRing, tagCard);

    const matTagDecal = makeCanvasDecal('mat_gift_tag_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.box;
        ctx2d.lineWidth = 10;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#252A34';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('FOR YOU', w * 0.5, h * 0.46, w - 48);
        ctx2d.fillStyle = pal.box;
        ctx2d.fillRect(w * 0.24, h * 0.72, w * 0.52, 10);
    }, { width: 256, height: 160, roughness: 0.72, metalness: 0.02 });
    mountSurfaceDecal('gift_tag_face', tagCard, matTagDecal, [0.122 * S, 0.084 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: tagGroup });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.9 }
    }));
    const coreGem = makeMesh('gift_core_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0))), matGlow, false);
    coreGem.scale.set(0.88, 1.25, 0.88);
    coreGem.userData.allowFloat = true;
    const coreHalo = makeMesh('gift_core_halo', new THREE.TorusGeometry(L.rCore * 1.18, 0.012 * S, 6, 18), matMetal, false);
    coreHalo.rotation.x = Math.PI * 0.5;
    coreHalo.userData.allowFloat = true;
    corePivot.add(coreGem, coreHalo);

    if (orbitCount > 0) {
        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.orbitCenterY, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'],
            idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.75 }
        }));
        const ringTiltGroup = new THREE.Group();
        ringTiltGroup.name = 'ring_1_tilt_offset';
        ringTiltGroup.rotation.set(0.36, 0, 0.22);
        ringPivot.add(ringTiltGroup);

        const orbitRing = makeMesh('gift_orbit_ring', new THREE.TorusGeometry(L.rOrbit, 0.016 * S, 8, 28), matMetal, false);
        orbitRing.rotation.x = Math.PI * 0.5;
        orbitRing.userData.allowFloat = true;
        ringTiltGroup.add(orbitRing);

        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
        for (let i = 0; i < orbitCount; i++) {
            const a = (i / orbitCount) * Math.PI * 2 + 0.4;
            const orbGem = makeMesh(`orb_sparkle_${i + 1}`, gemGeo, matGlow, false);
            orbGem.position.set(Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit);
            orbGem.scale.set(0.85, 1.28, 0.85);
            orbGem.userData.allowFloat = true;
            ringTiltGroup.add(orbGem);
        }
        gemGeo.dispose();
    }

    addSocket('label_anchor', animGroup, [0, L.topClearY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_gift_icon_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: hasPedestal ? 'bottom-center' : 'center',
        shading: meta.shading,
        alignMode: hasPedestal ? 'auto-bottom' : 'locked',
        rigMetrics: {}
    });
}