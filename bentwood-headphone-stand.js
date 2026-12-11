// Asset: bentwood_headphone_stand | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Sculpted mid-century bentwood Omega headphone stand with laminated veneer inlay, saddle-leather cushions, brass hardware, and optional valet tray + rear cable hook.

export const meta = {
    id: 'bentwood_headphone_stand',
    name: 'Bentwood Headphone Stand',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.45, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'desk_organizer', 'audio_stand'],
    sceneTags: ['ecommerce', 'product', 'bentwood', 'headphone_stand', 'walnut', 'artisan', 'audio', 'desk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'american_walnut', options: ['american_walnut', 'nordic_birch', 'ebony_brass'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        archHeight: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.28, step: 0.04 },
        archWidth: { type: 'number', group: 'proportion', default: 0.56, min: 0.46, max: 0.68, step: 0.04 },
        hasCableTrayAndHook: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'American Walnut Studio', values: { colorway: 'american_walnut', accentColor: '', archHeight: 1.08, archWidth: 0.56, hasCableTrayAndHook: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Nordic Minimal Stand', values: { colorway: 'nordic_birch', accentColor: '', archHeight: 0.90, archWidth: 0.46, hasCableTrayAndHook: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ebony Atelier', values: { colorway: 'ebony_brass', accentColor: '', archHeight: 1.26, archWidth: 0.66, hasCableTrayAndHook: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Warm Desk Underglow', values: { colorway: 'american_walnut', accentColor: '#FF9E2C', archHeight: 1.12, archWidth: 0.56, hasCableTrayAndHook: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Tall Birch Gallery', values: { colorway: 'nordic_birch', accentColor: '#00E5FF', archHeight: 1.16, archWidth: 0.60, hasCableTrayAndHook: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['studio_dac_headphone_amp', 'walnut_mechanical_keyboard_rest', 'brass_desk_cable_weight', 'acoustic_felt_desk_mat'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['american_walnut', 'nordic_birch', 'ebony_brass'], 'american_walnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const archHeight = clamp(options.archHeight, 0.90, 1.28, 1.08);
    const archWidth = clamp(options.archWidth, 0.46, 0.68, 0.56);
    const hasCableTrayAndHook = options.hasCableTrayAndHook !== undefined ? Boolean(options.hasCableTrayAndHook) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, archHeight, archWidth, hasCableTrayAndHook, nightMode, scale: S });

    const PALETTES = {
        american_walnut: { wood: '#8B5A34', inlay: '#D9BC96', leather: '#5A3620', brass: '#D4A24C', rubber: '#282C33', cable: '#3B424D', glow: '#FF9E2C' },
        nordic_birch: { wood: '#D6B992', inlay: '#8C623D', leather: '#B37A4C', brass: '#C7CCD4', rubber: '#323842', cable: '#4A5564', glow: '#00E5FF' },
        ebony_brass: { wood: '#3A312C', inlay: '#B88952', leather: '#2B2523', brass: '#DEB054', rubber: '#1F2228', cable: '#362D29', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.american_walnut;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const baseH = 0.095 * S;
    const footH = 0.022 * S;
    const baseY = footH + baseH * 0.5;
    const baseTopY = footH + baseH;
    const wallT = 0.044 * S;
    const archD = 0.34 * S;
    const archH = archHeight * S;
    const archW = archWidth * S;
    const baseW = Math.max(archW + 0.16 * S, 0.66 * S);
    const baseD = Math.max(archD + 0.24 * S, 0.58 * S);

    const L = strictLayout({
        S, footH, baseH, baseY, baseTopY, baseW, baseD,
        archH, archW, archD, wallT,
        hasCableTrayAndHook: hasCableTrayAndHook ? 1 : 0,
        smooth: roleProfile.smoothness || 2.35
    });

    const matWood = makeMat('mat_bentwood_primary', 'wood_natural', { color: pal.wood, roughness: 0.68, metalness: 0.04, microKind: 'wood', hdrClearcoat: 0.22 });
    const matInlay = makeMat('mat_bentwood_inlay', 'primary_surface', { color: pal.inlay, roughness: 0.62, metalness: 0.04, microKind: 'wood' });
    const matLeather = makeMat('mat_leather_pad', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matCable = makeMat('mat_braided_cable', 'cloth_accent', { color: pal.cable, roughness: 0.78, metalness: 0.03, microKind: 'cloth' });
    const matGlow = makeMat('mat_glow_accent', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.american_walnut;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bentwood_primary) matByName.mat_bentwood_primary.color.set(p.wood);
        if (matByName.mat_bentwood_inlay) matByName.mat_bentwood_inlay.color.set(p.inlay);
        if (matByName.mat_leather_pad) matByName.mat_leather_pad.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
        if (matByName.mat_braided_cable) matByName.mat_braided_cable.color.set(p.cable);
        if (matByName.mat_glow_accent) {
            matByName.mat_glow_accent.color.set(g);
            setDayEmissive(matByName.mat_glow_accent, g, 0.25);
            setNightEmissive(matByName.mat_glow_accent, g, 1.45);
        }
    });

    const rFoot = 0.052 * S;
    const footGeo = makeLatheProfile([[0, 0], [rFoot * 0.92, 0], [rFoot, L.footH * 0.55], [rFoot * 0.88, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 16);
    const collarGeo = makeLatheProfile([[0, 0], [rFoot * 1.06, 0], [rFoot * 1.06, 0.012 * S], [rFoot * 0.94, 0.016 * S], [0, 0.016 * S]], 16);
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
            const fx = sx * (L.baseW * 0.37);
            const fz = sz * (L.baseD * 0.36);
            const foot = makeMesh(`stand_foot_${tag}`, footGeo, matRubber);
            foot.position.set(fx, 0, fz);
            const collar = makeMesh(`stand_foot_collar_${tag}`, collarGeo, matBrass);
            collar.position.set(fx, L.footH - 0.004 * S, fz);
            animGroup.add(foot, collar);
        }
    }
    footGeo.dispose();
    collarGeo.dispose();

    const baseSlab = markNamedPart(makeMesh('stand_base_slab', makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 3, 2.5), matWood));
    baseSlab.position.set(0, L.baseY, 0);
    const baseSkirt = makeMesh('stand_base_brass_skirt', makeRoundedBox(L.baseW * 0.94, 0.018 * S, L.baseD * 0.93, 0.012 * S, 2, 2.4), matBrass);
    baseSkirt.position.set(0, L.footH + 0.004 * S, 0);
    const underglowBar = makeMesh('stand_underglow_bar', makeRoundedBox(L.baseW * 0.56, 0.010 * S, 0.018 * S, 0.004 * S, 2, 2.2), matGlow, false);
    underglowBar.position.set(0, L.footH + 0.008 * S, L.baseD * 0.45);
    animGroup.add(baseSlab, baseSkirt, underglowBar);

    const plaqueBezel = markNamedPart(makeMesh('stand_plaque_bezel', makeRoundedBox(0.24 * S, 0.052 * S, 0.022 * S, 0.007 * S, 2, 2.5), matBrass));
    mountOnBounds(plaqueBezel, baseSlab, '+z', 0.008 * S, [0, 0, 0], animGroup);
    const matPlaque = makeCanvasDecal('mat_brand_plaque_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1E1915';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = '#F2DFC0';
        ctx2d.font = 'bold 42px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('ATELIER BENTWOOD', w * 0.5, h * 0.42, w - 48);
        ctx2d.fillStyle = '#D4A24C';
        ctx2d.font = '600 24px sans-serif';
        ctx2d.fillText('STUDIO SERIES · 01', w * 0.5, h * 0.74, w - 64);
    }, { width: 512, height: 144, roughness: 0.34, metalness: 0.38 });
    mountSurfaceDecal('stand_plaque_face', plaqueBezel, matPlaque, [0.21 * S, 0.038 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

    const yFoot = L.baseTopY - 0.016 * S;
    const yTopCenter = L.baseTopY + L.archH - L.wallT * 0.5;
    const thetaMax = Math.PI * 0.58;
    const cosEnd = Math.cos(thetaMax);
    const rxArch = L.archW * 0.5 - L.wallT * 0.5;
    const ryArch = (yTopCenter - yFoot) / (1 - cosEnd);
    const yArchCenter = yTopCenter - ryArch;

    const evalArch = (s) => {
        const theta = s * thetaMax;
        const absS = Math.abs(s);
        const flare = absS > 0.78 ? Math.pow((absS - 0.78) / 0.22, 2) * 0.038 * S : 0;
        const x = Math.sin(theta) * rxArch + (s < 0 ? -flare : flare);
        const y = yArchCenter + Math.cos(theta) * ryArch;
        return [x, y];
    };
    const evalArchFrame = (s) => {
        const eps = 0.006;
        const p0 = evalArch(Math.max(-1, s - eps));
        const p1 = evalArch(Math.min(1, s + eps));
        const dx = p1[0] - p0[0];
        const dy = p1[1] - p0[1];
        const len = Math.hypot(dx, dy) || 1;
        const p = evalArch(s);
        return { x: p[0], y: p[1], nx: -dy / len, ny: dx / len };
    };

    const archSteps = 32;
    const halfT = L.wallT * 0.5;
    const omegaPts = [];
    for (let i = 0; i <= archSteps; i++) {
        const s = 1 - (2 * i) / archSteps;
        const f = evalArchFrame(s);
        omegaPts.push([f.x + f.nx * halfT, f.y + f.ny * halfT]);
    }
    for (let i = 0; i <= archSteps; i++) {
        const s = -1 + (2 * i) / archSteps;
        const f = evalArchFrame(s);
        omegaPts.push([f.x - f.nx * halfT, f.y - f.ny * halfT]);
    }
    const omegaArch = markNamedPart(makeMesh('stand_bentwood_arch', makeBeveledExtrude(omegaPts, L.archD, 0.012 * S, { axis: 'z', bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.10 }), matWood));
    omegaArch.position.set(0, 0, -L.archD * 0.5);
    animGroup.add(omegaArch);

    const inlayPts = [];
    const inlayOuter = -halfT + 0.016 * S;
    const inlayInner = -halfT - 0.004 * S;
    for (let i = 0; i <= archSteps; i++) {
        const s = 1 - (2 * i) / archSteps;
        const f = evalArchFrame(s);
        inlayPts.push([f.x + f.nx * inlayOuter, f.y + f.ny * inlayOuter]);
    }
    for (let i = 0; i <= archSteps; i++) {
        const s = -1 + (2 * i) / archSteps;
        const f = evalArchFrame(s);
        inlayPts.push([f.x + f.nx * inlayInner, f.y + f.ny * inlayInner]);
    }
    const inlayDepth = L.archD - 0.022 * S;
    const veneerInlay = makeMesh('stand_veneer_inlay', makeBeveledExtrude(inlayPts, inlayDepth, 0.005 * S, { axis: 'z', bevelSegments: 2, smoothBevel: true }), matInlay);
    veneerInlay.position.set(0, 0, -inlayDepth * 0.5);
    animGroup.add(veneerInlay);

    const footLeft = evalArchFrame(-0.98);
    const footRight = evalArchFrame(0.98);
    for (const [tag, fp] of [['l', footLeft], ['r', footRight]]) {
        const bracket = makeMesh(`stand_arch_bracket_${tag}`, makeRoundedBox(0.088 * S, 0.036 * S, L.archD + 0.026 * S, 0.010 * S, 2, L.smooth), matBrass);
        bracket.position.set(fp.x, L.baseTopY + 0.012 * S, 0);
        animGroup.add(bracket);
    }

    const crownSteps = 18;
    const crownSpan = 0.34;
    const cushionPts = [];
    for (let i = 0; i <= crownSteps; i++) {
        const s = crownSpan - (2 * crownSpan * i) / crownSteps;
        const f = evalArchFrame(s);
        const puff = Math.cos((s / crownSpan) * Math.PI * 0.5) * 0.012 * S;
        cushionPts.push([f.x + f.nx * (halfT + 0.016 * S + puff), f.y + f.ny * (halfT + 0.016 * S + puff)]);
    }
    for (let i = 0; i <= crownSteps; i++) {
        const s = -crownSpan + (2 * crownSpan * i) / crownSteps;
        const f = evalArchFrame(s);
        cushionPts.push([f.x + f.nx * (halfT - 0.006 * S), f.y + f.ny * (halfT - 0.006 * S)]);
    }
    const cushionD = L.archD * 0.88;
    const crownCushion = markNamedPart(makeMesh('stand_leather_crown_cushion', makeBeveledExtrude(cushionPts, cushionD, 0.009 * S, { axis: 'z', bevelSegments: 3, smoothBevel: true }), matLeather));
    crownCushion.position.set(0, 0, -cushionD * 0.5);
    animGroup.add(crownCushion);

    const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [tag, sPos] of [['l', -crownSpan], ['r', crownSpan]]) {
        const f = evalArchFrame(sPos);
        const rotZ = Math.atan2(f.ny, f.nx) - Math.PI * 0.5;
        const clampBar = makeMesh(`stand_crown_clamp_${tag}`, makeRoundedBox(0.026 * S, 0.022 * S, L.archD * 0.94, 0.006 * S, 2, L.smooth), matBrass);
        clampBar.position.set(f.x + f.nx * (halfT + 0.008 * S), f.y + f.ny * (halfT + 0.008 * S), 0);
        clampBar.rotation.z = rotZ;
        animGroup.add(clampBar);

        for (const sz of [-1, 1]) {
            const rivet = makeMesh(`stand_crown_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
            rivet.position.set(f.x + f.nx * (halfT + 0.019 * S), f.y + f.ny * (halfT + 0.019 * S), sz * (L.archD * 0.34));
            animGroup.add(rivet);
        }
    }

    for (const [tag, sPad] of [['l', -0.58], ['r', 0.58]]) {
        const f = evalArchFrame(sPad);
        const rotZ = Math.atan2(f.ny, f.nx) - Math.PI * 0.5;
        const earRing = makeMesh(`stand_earcup_ring_${tag}`, makeRoundedBox(0.14 * S, 0.018 * S, L.archD * 0.72, 0.008 * S, 2, L.smooth), matBrass);
        earRing.position.set(f.x + f.nx * (halfT + 0.003 * S), f.y + f.ny * (halfT + 0.003 * S), 0);
        earRing.rotation.z = rotZ;
        const earPad = markNamedPart(makeMesh(`stand_earcup_pad_${tag}`, makeRoundedBox(0.116 * S, 0.024 * S, L.archD * 0.62, 0.010 * S, 3, 2.3), matLeather));
        earPad.position.set(f.x + f.nx * (halfT + 0.014 * S), f.y + f.ny * (halfT + 0.014 * S), 0);
        earPad.rotation.z = rotZ;
        animGroup.add(earRing, earPad);
    }

    const fBraceL = evalArchFrame(-0.82);
    const fBraceR = evalArchFrame(0.82);
    const braceY = fBraceL.y;
    const braceSpan = Math.abs(fBraceR.x - fBraceL.x) + L.wallT * 0.6;
    const rBrace = 0.016 * S;
    const braceGeo = makeLatheProfile([
        [0, -braceSpan * 0.5], [rBrace * 1.35, -braceSpan * 0.5], [rBrace * 1.35, -braceSpan * 0.44],
        [rBrace, -braceSpan * 0.42], [rBrace, braceSpan * 0.42],
        [rBrace * 1.35, braceSpan * 0.44], [rBrace * 1.35, braceSpan * 0.5], [0, braceSpan * 0.5]
    ], 14);
    const crossBrace = markNamedPart(makeMesh('stand_brass_cross_brace', braceGeo, matBrass));
    crossBrace.rotation.z = -Math.PI * 0.5;
    crossBrace.position.set(0, braceY, 0);
    animGroup.add(crossBrace);
    braceGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, braceY + 0.085 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.7 }
    }));
    const coreStem = makeMesh('stand_core_stem', makeRoundedBox(0.022 * S, 0.068 * S, 0.022 * S, 0.006 * S, 2, L.smooth), matBrass);
    coreStem.position.set(0, braceY + 0.032 * S, 0);
    animGroup.add(coreStem);
    const coreRing = makeMesh('stand_core_medallion_ring', new THREE.TorusGeometry(0.054 * S, 0.010 * S, 8, 22), matBrass);
    const coreGem = makeMesh('stand_core_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0))), matGlow, false);
    corePivot.add(coreRing, coreGem);

    const rearPlate = makeMesh('stand_rear_brass_plate', makeRoundedBox(0.20 * S, 0.044 * S, 0.018 * S, 0.006 * S, 2, L.smooth), matBrass);
    mountOnBounds(rearPlate, baseSlab, '-z', 0.006 * S, [0, 0, 0], animGroup);
    for (const sx of [-1, 1]) {
        const rearRivet = makeMesh(`stand_rear_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matWood);
        rearRivet.position.set(sx * 0.076 * S, L.baseY, -L.baseD * 0.5 - 0.010 * S);
        animGroup.add(rearRivet);
    }

    if (hasCableTrayAndHook) {
        const trayW = L.baseW * 0.56;
        const trayD = 0.14 * S;
        const trayH = 0.032 * S;
        const trayZ = L.baseD * 0.5 - trayD * 0.5 - 0.042 * S;
        const valetTray = markNamedPart(makeMesh('stand_valet_tray', makeRecessedPanel(trayW, trayH, trayD, 0.020 * S, 0.016 * S, 0.005 * S, { upAxis: '+y' }), matBrass));
        valetTray.position.set(0, L.baseTopY + trayH * 0.5 - 0.008 * S, trayZ);
        const trayLiner = makeMesh('stand_valet_tray_liner', makeRoundedBox(trayW - 0.046 * S, 0.008 * S, trayD - 0.046 * S, 0.003 * S, 2, 2.2), matLeather);
        trayLiner.position.set(0, L.baseTopY + 0.008 * S, trayZ);
        animGroup.add(valetTray, trayLiner);

        const rJack = 0.011 * S;
        const adapterGeo = makeLatheProfile([
            [0, -0.052 * S], [rJack * 1.35, -0.052 * S], [rJack * 1.35, -0.008 * S],
            [rJack * 0.72, -0.006 * S], [rJack * 0.72, 0.042 * S], [rJack * 0.90, 0.046 * S],
            [0.003 * S, 0.056 * S], [0, 0.056 * S]
        ], 14);
        const adapter = markNamedPart(makeMesh('stand_audio_adapter', adapterGeo, matBrass));
        adapter.rotation.set(0, 0.22, -Math.PI * 0.5);
        adapter.position.set(-0.02 * S, L.baseTopY + 0.024 * S, trayZ);
        animGroup.add(adapter);
        adapterGeo.dispose();

        const hookY = braceY + 0.04 * S;
        const hookBackZ = -L.archD * 0.5;
        const hookMount = makeMesh('stand_rear_hook_mount', makeRoundedBox(0.068 * S, 0.068 * S, 0.024 * S, 0.008 * S, 2, L.smooth), matBrass);
        hookMount.position.set(0, hookY, hookBackZ - 0.004 * S);
        const hookPts = [
            [0, hookY, hookBackZ - 0.006 * S],
            [0, hookY, hookBackZ - 0.072 * S],
            [0, hookY + 0.018 * S, hookBackZ - 0.094 * S],
            [0, hookY + 0.052 * S, hookBackZ - 0.096 * S]
        ];
        const hookArm = markNamedPart(makeMesh('stand_rear_cable_hook', makeTaperedTube(hookPts, [0.012 * S, 0.011 * S, 0.010 * S, 0.012 * S], 18, 10, { capEnds: true }), matBrass));
        const hookKnob = makeMesh('stand_rear_hook_knob', new THREE.SphereGeometry(0.016 * S, 10, 8), matBrass);
        hookKnob.position.set(0, hookY + 0.055 * S, hookBackZ - 0.096 * S);
        animGroup.add(hookMount, hookArm, hookKnob);

        const coilPts = [];
        const coilSegs = 20;
        const coilRx = 0.064 * S;
        const coilRy = 0.092 * S;
        const coilCenterY = hookY - coilRy + 0.014 * S;
        const coilZ = hookBackZ - 0.064 * S;
        for (let i = 0; i < coilSegs; i++) {
            const a = (i / coilSegs) * Math.PI * 2;
            coilPts.push([Math.sin(a) * coilRx, coilCenterY + Math.cos(a) * coilRy, coilZ - Math.sin(a * 2) * 0.006 * S]);
        }
        const cableCoil = markNamedPart(makeMesh('stand_coiled_audio_cable', makeTaperedTube(coilPts, 0.011 * S, 28, 10, { closed: true }), matCable));
        const cableTie = makeMesh('stand_cable_leather_tie', makeRoundedBox(0.036 * S, 0.028 * S, 0.032 * S, 0.008 * S, 2, L.smooth), matLeather);
        cableTie.position.set(0, coilCenterY - coilRy + 0.004 * S, coilZ);
        animGroup.add(cableCoil, cableTie);
    }

    rivetGeo.dispose();

    const crownTopY = L.baseTopY + L.archH + 0.028 * S;
    addSocket('label_anchor', animGroup, [0, crownTopY + 0.14 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, crownTopY, 0], [0, 0, 0], { accepts: ['prop_small', 'hat', 'helmet'] });

    addAutoCollider(baseSlab, { name: 'col_stand_base', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(omegaArch, { name: 'col_stand_arch', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}