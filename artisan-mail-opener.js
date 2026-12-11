// Asset: artisan_mail_opener | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial executive mail opener with sculpted diamond blade, turned grip, pommel jewel & optional velvet desk stand.

export const meta = {
    id: 'artisan_mail_opener',
    name: 'Artisan Brass Mail Opener',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'desk_stationery', 'handheld_tool'],
    sceneTags: ['mail_opener', 'letter_opener', 'stationery', 'desk', 'executive', 'product', 'showcase', 'brass', 'walnut'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'walnut_brass', options: ['walnut_brass', 'obsidian_chrome', 'ivory_rose_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeLength: { type: 'number', group: 'proportion', default: 0.78, min: 0.62, max: 0.94, step: 0.08 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasOrnateGuard: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Walnut & Brass Hero', values: { colorway: 'walnut_brass', accentColor: '', bladeLength: 0.78, hasPedestal: true, hasOrnateGuard: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Obsidian Minimal', values: { colorway: 'obsidian_chrome', accentColor: '', bladeLength: 0.62, hasPedestal: true, hasOrnateGuard: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ivory Collector', values: { colorway: 'ivory_rose_gold', accentColor: '', bladeLength: 0.94, hasPedestal: true, hasOrnateGuard: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Gallery Showcase', values: { colorway: 'obsidian_chrome', accentColor: '#FF9E2C', bladeLength: 0.78, hasPedestal: true, hasOrnateGuard: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Floating Hero Opener', values: { colorway: 'walnut_brass', accentColor: '#C93B4B', bladeLength: 0.86, hasPedestal: false, hasOrnateGuard: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['executive_fountain_pen', 'brass_wax_seal_stamp', 'artisan_desk_organizer', 'vintage_brass_desk_lamp'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['walnut_brass', 'obsidian_chrome', 'ivory_rose_gold'], 'walnut_brass');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeLength = clamp(options.bladeLength, 0.62, 0.94, 0.78);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasOrnateGuard = options.hasOrnateGuard !== undefined ? Boolean(options.hasOrnateGuard) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bladeLength, hasPedestal, hasOrnateGuard, nightMode, scale: S });

    const PALETTES = {
        walnut_brass: { wood: '#7A4E2D', hardware: '#D4A24C', blade: '#C6D1DC', velvet: '#6B222E', rubber: '#282C34', paper: '#F5ECDC', glow: '#C93B4B', plaqueBg: '#1D1814' },
        obsidian_chrome: { wood: '#2B303A', hardware: '#B8C4D0', blade: '#DCE5EE', velvet: '#1F3A52', rubber: '#1C2026', paper: '#EFECE6', glow: '#00E5FF', plaqueBg: '#11161F' },
        ivory_rose_gold: { wood: '#E8DAC6', hardware: '#D89A84', blade: '#D4DCE4', velvet: '#3A4F41', rubber: '#33302E', paper: '#FFF8EC', glow: '#FF9E2C', plaqueBg: '#241B18' }
    };
    const pal = PALETTES[colorway] || PALETTES.walnut_brass;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({ id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway });

    const footH = 0.028 * S;
    const plinthH = 0.125 * S;
    const plinthTopY = 0.020 * S + plinthH;
    const trayH = 0.032 * S;
    const trayRecess = 0.018 * S;
    const trayFloorY = plinthTopY + 0.010 * S + trayH * 0.5 - trayRecess;
    const openerZ = hasPedestal ? -0.055 * S : 0;
    const openerY = hasPedestal ? (plinthTopY + 0.235 * S) : 0;
    const tiltZ = hasPedestal ? 0.085 : 0.14;

    const L = strictLayout({
        S,
        footH,
        plinthW: 1.08 * S,
        plinthH,
        plinthD: 0.46 * S,
        plinthTopY,
        trayH,
        trayRecess,
        trayFloorY,
        openerX: -0.14 * S,
        openerY,
        openerZ,
        tiltZ,
        handleLen: 0.42 * S,
        rHandleMid: 0.044 * S,
        rHandleNeck: 0.030 * S,
        bolsterW: 0.078 * S,
        bolsterH: 0.118 * S,
        bolsterD: 0.062 * S,
        bladeLen: bladeLength * S,
        bladeWBase: 0.086 * S,
        bladeWShoulder: 0.094 * S,
        bladeThick: 0.024 * S,
        rPommelRing: 0.048 * S,
        rGem: 0.026 * S,
        rPost: 0.020 * S,
        cradleLX: -0.34 * S,
        cradleRX: 0.24 * S
    });

    const matWood = makeMat('mat_opener_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.04, microKind: 'wood' });
    const matHardware = makeMat('mat_opener_hardware', 'metal_hardware', { color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
    const matBlade = makeMat('mat_opener_blade', 'primary_surface', { color: pal.blade, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, hdrClearcoat: 0.55 });
    const matVelvet = makeMat('mat_opener_velvet', 'cloth_accent', { color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matRubber = makeMat('mat_opener_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.86, metalness: 0.04, microKind: 'rubber' });
    const matPaper = makeMat('mat_opener_paper', 'secondary_trim', { color: pal.paper, roughness: 0.82, metalness: 0.02 });
    const matGlow = makeMat('mat_opener_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_opener_wood) matByName.mat_opener_wood.color.set(p.wood);
        if (matByName.mat_opener_hardware) matByName.mat_opener_hardware.color.set(p.hardware);
        if (matByName.mat_opener_blade) matByName.mat_opener_blade.color.set(p.blade);
        if (matByName.mat_opener_velvet) matByName.mat_opener_velvet.color.set(p.velvet);
        if (matByName.mat_opener_rubber) matByName.mat_opener_rubber.color.set(p.rubber);
        if (matByName.mat_opener_paper) matByName.mat_opener_paper.color.set(p.paper);
        if (matByName.mat_opener_glow) {
            matByName.mat_opener_glow.color.set(g);
            setDayEmissive(matByName.mat_opener_glow, g, 0.22);
            setNightEmissive(matByName.mat_opener_glow, g, 1.35);
        }
    });

    const openerPivot = markNamedPart(mountPivotAtLocal('opener_pivot', animGroup, [L.openerX, L.openerY, L.openerZ], {
        role: 'showcase_hero',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-180, 180], z: [-25, 25] },
        ...(!hasPedestal ? { idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.65 } } : {})
    }));
    const openerOffset = makeOffsetGroup(openerPivot, 'opener_offset', { rot: [0, 0, L.tiltZ], pos: [0, 0, 0] });

    const handlePts = [
        [0, 0],
        [L.rHandleNeck * 0.92, 0.005 * S],
        [L.rHandleNeck, 0.055 * S],
        [L.rHandleMid * 0.96, 0.145 * S],
        [L.rHandleMid, 0.240 * S],
        [L.rHandleMid * 0.88, 0.345 * S],
        [L.rHandleNeck * 0.95, L.handleLen - 0.012 * S],
        [0, L.handleLen]
    ];
    const handleCore = markNamedPart(makeMesh('opener_handle_core', makeLatheProfile(handlePts, 20, [1.0, 1.0, 0.78]), matWood));
    handleCore.rotation.z = Math.PI * 0.5;
    handleCore.position.set(-L.bolsterW * 0.42, 0, 0);
    openerOffset.add(handleCore);

    const inlayGeo = makeRoundedBox(L.handleLen * 0.62, 0.016 * S, 0.014 * S, 0.004 * S, 2, roleProfile.smoothness);
    for (const sz of [-1, 1]) {
        const inlay = makeMesh(`opener_handle_inlay_${sz > 0 ? 'f' : 'b'}`, inlayGeo, matHardware);
        inlay.position.set(-L.bolsterW * 0.42 - L.handleLen * 0.48, 0, sz * (L.rHandleMid * 0.76));
        openerOffset.add(inlay);
    }
    inlayGeo.dispose();

    for (const sy of [-1, 1]) {
        const flutePts = [
            [-L.bolsterW * 0.48, sy * (L.rHandleNeck * 0.98), 0],
            [-L.bolsterW * 0.42 - L.handleLen * 0.45, sy * (L.rHandleMid * 1.02), 0],
            [-L.bolsterW * 0.42 - L.handleLen * 0.88, sy * (L.rHandleNeck * 0.98), 0]
        ];
        const fluteGeo = makeTaperedTube(flutePts, [0.007 * S, 0.010 * S, 0.007 * S], 12, 8, { profile: 'd_trim', widthHint: [0, 0, 1] });
        openerOffset.add(makeMesh(`opener_grip_flute_${sy > 0 ? 'top' : 'bot'}`, fluteGeo, matHardware));
    }

    const ringOffsets = [0.075, 0.48, 0.86];
    const ringGeo = new THREE.TorusGeometry(L.rHandleMid * 0.97, 0.009 * S, 8, 20);
    for (const [idx, frac] of ringOffsets.entries()) {
        const band = makeMesh(`opener_handle_band_${idx + 1}`, ringGeo, matHardware);
        const radScale = frac === 0.48 ? 1.04 : 0.86;
        band.rotation.y = Math.PI * 0.5;
        band.scale.set(0.80 * radScale, radScale, 1.0);
        band.position.set(-L.bolsterW * 0.42 - L.handleLen * frac, 0, 0);
        openerOffset.add(band);
    }
    ringGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    for (const sz of [-1, 1]) {
        for (const [idx, frac] of [0.28, 0.68].entries()) {
            const rivet = makeMesh(`opener_handle_rivet_${sz > 0 ? 'f' : 'b'}_${idx + 1}`, rivetGeo, matHardware);
            rivet.position.set(-L.bolsterW * 0.42 - L.handleLen * frac, 0, sz * (L.rHandleMid * 0.80));
            openerOffset.add(rivet);
        }
    }
    rivetGeo.dispose();

    const pommelX = -L.bolsterW * 0.42 - L.handleLen;
    const pommelCollarPts = [
        [0, 0],
        [L.rHandleNeck * 1.12, 0.004 * S],
        [L.rHandleNeck * 1.22, 0.022 * S],
        [L.rHandleNeck * 0.90, 0.044 * S],
        [0, 0.048 * S]
    ];
    const pommelCollar = markNamedPart(makeMesh('opener_pommel_collar', makeLatheProfile(pommelCollarPts, 18, [1.0, 1.0, 0.84]), matHardware));
    pommelCollar.rotation.z = Math.PI * 0.5;
    pommelCollar.position.set(pommelX + 0.012 * S, 0, 0);
    openerOffset.add(pommelCollar);

    const pommelRingX = pommelX - L.rPommelRing * 0.92;
    const pommelRing = markNamedPart(makeMesh('opener_pommel_ring', new THREE.TorusGeometry(L.rPommelRing, 0.012 * S, 10, 24), matHardware));
    pommelRing.position.set(pommelRingX, 0, 0);
    openerOffset.add(pommelRing);

    const pommelCap = makeMesh('opener_pommel_cap', new THREE.SphereGeometry(0.016 * S, 10, 8), matHardware);
    pommelCap.position.set(pommelRingX - L.rPommelRing - 0.006 * S, 0, 0);
    openerOffset.add(pommelCap);

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', openerOffset, [pommelRingX, 0, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.9 }
    }));
    const pommelGem = makeMesh('opener_pommel_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0))), matGlow, false);
    corePivot.add(pommelGem);

    const bolster = markNamedPart(makeMesh('opener_bolster_main', makeRoundedBox(L.bolsterW, L.bolsterH, L.bolsterD, 0.016 * S, 3, 2.55), matHardware));
    bolster.position.set(0, 0, 0);
    openerOffset.add(bolster);

    const matCrest = makeCanvasDecal('mat_opener_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.plaqueBg;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.hardware;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.hardware;
        ctx2d.font = 'bold 120px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('IX', w * 0.5, h * 0.52, w - 80);
    }, { width: 256, height: 256, dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true });

    for (const sz of [-1, 1]) {
        const bRecess = makeMesh(`opener_bolster_recess_${sz > 0 ? 'f' : 'b'}`, makeRecessedPanel(L.bolsterW * 0.68, L.bolsterH * 0.62, 0.016 * S, 0.010 * S, 0.009 * S, 0.003 * S), matRubber);
        bRecess.position.set(0, 0, sz * (L.bolsterD * 0.5 + 0.001 * S));
        if (sz < 0) bRecess.rotation.y = Math.PI;
        openerOffset.add(bRecess);
        mountSurfaceDecal(`opener_bolster_crest_${sz > 0 ? 'f' : 'b'}`, bolster, matCrest, [L.bolsterW * 0.54, L.bolsterH * 0.48], {
            face: sz > 0 ? '+z' : '-z', surfaceOffset: 0.010 * S, parent: openerOffset
        });
    }

    const bladeFerrule = makeMesh('opener_ferrule_blade', makeRoundedBox(0.052 * S, L.bladeWBase * 1.16, L.bladeThick * 1.65, 0.009 * S, 2, roleProfile.smoothness), matHardware);
    bladeFerrule.position.set(L.bolsterW * 0.48, 0, 0);
    openerOffset.add(bladeFerrule);

    if (hasOrnateGuard) {
        for (const sy of [-1, 1]) {
            const scrollPts = [
                [0.006 * S, sy * (L.bolsterH * 0.42), 0],
                [0.032 * S, sy * (L.bolsterH * 0.78), 0],
                [-0.018 * S, sy * (L.bolsterH * 1.06), 0],
                [-0.052 * S, sy * (L.bolsterH * 0.88), 0]
            ];
            const scrollGeo = makeTaperedTube(scrollPts, [0.014 * S, 0.012 * S, 0.010 * S, 0.008 * S], 16, 8, { profile: 'd_trim', widthHint: [0, 0, 1] });
            openerOffset.add(makeMesh(`opener_guard_scroll_${sy > 0 ? 'top' : 'bot'}`, scrollGeo, matHardware));
            const finial = makeMesh(`opener_guard_finial_${sy > 0 ? 'top' : 'bot'}`, new THREE.SphereGeometry(0.014 * S, 10, 8), matHardware);
            finial.position.set(-0.052 * S, sy * (L.bolsterH * 0.88), 0);
            openerOffset.add(finial);
        }
        for (const sz of [-1, 1]) {
            const cheek = makeMesh(`opener_guard_cheek_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.036 * S, L.bolsterH * 1.12, 0.012 * S, 0.004 * S, 2, roleProfile.smoothness), matHardware);
            cheek.position.set(-0.004 * S, 0, sz * (L.bolsterD * 0.44));
            openerOffset.add(cheek);
        }
    }

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.bladeLen, L.bladeWBase, L.bladeWShoulder, L.bladeThick, 0.24), 0.14);
    const bladeMesh = markNamedPart(makeMesh('opener_blade_main', bladeGeo, matBlade));
    bladeMesh.rotation.z = -Math.PI * 0.5;
    bladeMesh.position.set(L.bolsterW * 0.52, 0, 0);
    openerOffset.add(bladeMesh);

    const ricassoCollar = makeMesh('opener_blade_ricasso', makeRoundedBox(0.044 * S, L.bladeWBase * 0.88, L.bladeThick * 1.18, 0.006 * S, 2, roleProfile.smoothness), matHardware);
    ricassoCollar.position.set(L.bolsterW * 0.52 + 0.042 * S, 0, 0);
    openerOffset.add(ricassoCollar);

    const fullerGeo = makeRoundedBox(L.bladeLen * 0.54, 0.016 * S, 0.008 * S, 0.003 * S, 2, roleProfile.smoothness);
    const ridgeGeo = makeRoundedBox(L.bladeLen * 0.24, 0.009 * S, 0.009 * S, 0.0025 * S, 2, roleProfile.smoothness);
    for (const sz of [-1, 1]) {
        const fuller = makeMesh(`opener_blade_fuller_${sz > 0 ? 'f' : 'b'}`, fullerGeo, matRubber);
        fuller.position.set(L.bolsterW * 0.52 + L.bladeLen * 0.36, 0, sz * (L.bladeThick * 0.42));
        openerOffset.add(fuller);
        const ridge = makeMesh(`opener_blade_ridge_${sz > 0 ? 'f' : 'b'}`, ridgeGeo, matHardware);
        ridge.position.set(L.bolsterW * 0.52 + L.bladeLen * 0.20, 0, sz * (L.bladeThick * 0.50));
        openerOffset.add(ridge);
    }
    fullerGeo.dispose();
    ridgeGeo.dispose();

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth_base', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.030 * S, 3, 2.55), matWood));
        plinth.position.set(0, 0.020 * S + L.plinthH * 0.5, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, L.footH, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
                foot.position.set(sx * (L.plinthW * 0.42), L.footH * 0.5, sz * (L.plinthD * 0.36));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const velvetTray = markNamedPart(makeMesh('plinth_velvet_tray', makeRecessedPanel(L.plinthW * 0.88, L.trayH, L.plinthD * 0.74, 0.028 * S, L.trayRecess, 0.007 * S, { upAxis: '+y' }), matVelvet));
        velvetTray.position.set(0, L.plinthTopY + 0.010 * S, 0);
        animGroup.add(velvetTray);

        const railGeo = makeRoundedBox(L.plinthW * 0.90, 0.016 * S, 0.016 * S, 0.005 * S, 2, roleProfile.smoothness);
        for (const sz of [-1, 1]) {
            const rail = makeMesh(`plinth_trim_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matHardware);
            rail.position.set(0, L.plinthTopY - 0.016 * S, sz * (L.plinthD * 0.5 + 0.002 * S));
            animGroup.add(rail);
        }
        railGeo.dispose();

        const cradleSpecs = [
            { tag: 'l', x: L.cradleLX, halfH: L.rHandleMid * 0.92, cradleW: 0.036 * S },
            { tag: 'r', x: L.cradleRX, halfH: L.bladeWShoulder * 0.42, cradleW: 0.030 * S }
        ];
        for (const cs of cradleSpecs) {
            const axisYAtX = L.openerY + (cs.x - L.openerX) * Math.tan(L.tiltZ);
            const saddleBotY = axisYAtX - cs.halfH;
            const postBaseY = L.plinthTopY - 0.015 * S;
            const postH = Math.max(0.06 * S, saddleBotY - postBaseY + 0.012 * S);
            const postPts = [
                [0, 0],
                [L.rPost * 1.45, 0.005 * S],
                [L.rPost * 1.35, 0.022 * S],
                [L.rPost * 0.85, postH * 0.45],
                [L.rPost * 1.10, postH - 0.012 * S],
                [0, postH]
            ];
            const post = markNamedPart(makeMesh(`cradle_post_${cs.tag}`, makeLatheProfile(postPts, 16), matHardware));
            post.position.set(cs.x, postBaseY, L.openerZ);
            animGroup.add(post);

            const uPts = [
                [0, 0.044 * S, -0.038 * S],
                [0, 0.006 * S, -0.026 * S],
                [0, 0, 0],
                [0, 0.006 * S, 0.026 * S],
                [0, 0.044 * S, 0.038 * S]
            ];
            const saddleGeo = makeTaperedTube(uPts, 0.012 * S, 14, 8, { profile: 'd_trim', widthHint: [1, 0, 0] });
            const saddle = makeMesh(`cradle_saddle_${cs.tag}`, saddleGeo, matHardware);
            saddle.position.set(cs.x, saddleBotY - 0.004 * S, L.openerZ);
            animGroup.add(saddle);
        }

        const plaqueHousing = markNamedPart(makeMesh('showcase_plaque_bezel', makeRoundedBox(0.38 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.55), matHardware));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_opener_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = pal.plaqueBg;
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.hardware;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 34px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('ARTISAN MAIL OPENER', w * 0.5, h * 0.40, w - 64);
            ctx2d.fillStyle = pal.hardware;
            ctx2d.font = '600 22px sans-serif';
            ctx2d.fillText('FORGED SERIES IX', w * 0.5, h * 0.72, w - 64);
        }, { width: 512, height: 144, dayEmissive: glowHex, dayEmissiveIntensity: 0.16, nightEmissive: glowHex, nightEmissiveIntensity: 1.10, nightUseAccent: true });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.33 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        const envGroup = makeOffsetGroup(animGroup, 'envelope_prop_group', { rot: [0, -0.09, 0], pos: [-0.04 * S, L.trayFloorY + 0.008 * S, 0.072 * S] });
        const envBody = markNamedPart(makeMesh('envelope_body', makeRoundedBox(0.24 * S, 0.018 * S, 0.125 * S, 0.005 * S, 2, 2.3), matPaper));
        const envFlap = makeMesh('envelope_flap', makeRoundedBox(0.21 * S, 0.008 * S, 0.072 * S, 0.003 * S, 2, 2.3), matPaper);
        envFlap.position.set(0, 0.011 * S, -0.020 * S);
        const waxPts = [
            [0, 0],
            [0.025 * S, 0.001 * S],
            [0.026 * S, 0.008 * S],
            [0.020 * S, 0.012 * S],
            [0, 0.013 * S]
        ];
        const waxSeal = markNamedPart(makeMesh('envelope_wax_seal', makeLatheProfile(waxPts, 16), matGlow));
        waxSeal.position.set(0, 0.014 * S, 0.012 * S);
        envGroup.add(envBody, envFlap, waxSeal);
    }

    addSocket('label_anchor', animGroup, [0, L.openerY + 0.24 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('grip', openerOffset, [-L.bolsterW * 0.42 - L.handleLen * 0.48, 0, 0], [0, 0, -Math.PI * 0.5], { provides: 'tool' });
    addAutoCollider(animGroup, { name: 'col_mail_opener_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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