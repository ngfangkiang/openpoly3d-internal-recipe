// Asset: harmonica_blues | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'harmonica_blues',
    name: 'Blues Diatonic Harmonica',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.68, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'musical_instrument'],
    sceneTags: ['harmonica', 'blues', 'music', 'instrument', 'vintage', 'product', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_chrome', options: ['classic_chrome', 'vintage_brass', 'midnight_blues'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.05, min: 0.90, max: 1.25, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasSideVents: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Chrome Showcase', values: { colorway: 'classic_chrome', accentColor: '', bodyLength: 1.05, hasPedestal: true, hasSideVents: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Blues Harp', values: { colorway: 'classic_chrome', accentColor: '', bodyLength: 0.90, hasPedestal: false, hasSideVents: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Brass Collector', values: { colorway: 'vintage_brass', accentColor: '', bodyLength: 1.25, hasPedestal: true, hasSideVents: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Blues Stage', values: { colorway: 'midnight_blues', accentColor: '#00E5FF', bodyLength: 1.10, hasPedestal: true, hasSideVents: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Standalone Vintage Brass', values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', bodyLength: 1.05, hasPedestal: false, hasSideVents: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['vintage_blues_microphone', 'acoustic_blues_guitar_display', 'tube_amp_mini_showcase', 'vinyl_blues_record_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_chrome', 'vintage_brass', 'midnight_blues'], 'classic_chrome');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.90, 1.25, 1.05);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasSideVents = options.hasSideVents !== undefined ? Boolean(options.hasSideVents) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hasPedestal, hasSideVents, nightMode, scale: S });

    const PALETTES = {
        classic_chrome: {
            cover: '#D4DEE8', comb: '#9C6B3F', reed: '#D4A24C',
            plinth: '#3E281B', velvet: '#7E2232', dark: '#242830',
            engraveInk: '#252B34', glow: '#FF9E2C'
        },
        vintage_brass: {
            cover: '#D4A24C', comb: '#6E4726', reed: '#B8C4D0',
            plinth: '#2B2420', velvet: '#2B5B40', dark: '#1E2228',
            engraveInk: '#2C2115', glow: '#FF9E2C'
        },
        midnight_blues: {
            cover: '#2E4366', comb: '#383E4A', reed: '#DFB056',
            plinth: '#1F242D', velvet: '#274685', dark: '#181C24',
            engraveInk: '#E6EEF8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_chrome;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        bodyLen: bodyLength * S,
        bodyD: 0.30 * S,
        combH: 0.088 * S,
        reedH: 0.016 * S,
        coverLen: bodyLength * 0.90 * S,
        coverArchH: 0.078 * S,
        coverWallT: 0.014 * S,
        flangeW: 0.068 * S,
        plinthW: (bodyLength + 0.22) * S,
        plinthH: 0.145 * S,
        plinthD: 0.56 * S,
        velvetH: 0.022 * S,
        cradleH: 0.135 * S,
        rScrew: 0.022 * S,
        rPillar: 0.013 * S,
        rFoot: 0.036 * S
    });

    const matCover = makeMat('mat_cover_metal', 'metal_hardware', {
        color: pal.cover, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.55
    });
    const matComb = makeMat('mat_comb_wood', 'wood_natural', {
        color: pal.comb, roughness: 0.72, metalness: 0.04, microKind: 'wood'
    });
    const matReed = makeMat('mat_brass_reed', 'metal_hardware', {
        color: pal.reed, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matPlinth = makeMat('mat_plinth_wood', 'secondary_trim', {
        color: pal.plinth, roughness: 0.76, metalness: 0.04, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_velvet_pad', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matDark = makeMat('mat_acoustic_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
    });
    const matGlow = makeMat('mat_stage_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_chrome;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cover_metal) matByName.mat_cover_metal.color.set(p.cover);
        if (matByName.mat_comb_wood) matByName.mat_comb_wood.color.set(p.comb);
        if (matByName.mat_brass_reed) matByName.mat_brass_reed.color.set(p.reed);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinth);
        if (matByName.mat_velvet_pad) matByName.mat_velvet_pad.color.set(p.velvet);
        if (matByName.mat_acoustic_dark) matByName.mat_acoustic_dark.color.set(p.dark);
        if (matByName.mat_stage_glow) {
            matByName.mat_stage_glow.color.set(g);
            setDayEmissive(matByName.mat_stage_glow, g, 0.28);
            setNightEmissive(matByName.mat_stage_glow, g, 1.45);
        }
    });

    const harmonicaHost = markNamedPart(makeGroup('harmonica_body_group'));
    animGroup.add(harmonicaHost);

    const combCore = markNamedPart(makeMesh(
        'harmonica_comb_core',
        makeRoundedBox(L.bodyLen, L.combH, L.bodyD * 0.86, 0.016 * S, 3, roleProfile.smoothness),
        matComb
    ));
    combCore.position.set(0, 0, -L.bodyD * 0.04);
    harmonicaHost.add(combCore);

    const holeSpanW = L.bodyLen * 0.80;
    const mouthCavity = markNamedPart(makeMesh(
        'harmonica_mouthpiece_cavity',
        makeRecessedPanel(holeSpanW + 0.036 * S, L.combH * 0.84, 0.056 * S, 0.014 * S, 0.034 * S, 0.005 * S),
        matDark
    ));
    mouthCavity.position.set(0, 0, L.bodyD * 0.42);
    harmonicaHost.add(mouthCavity);

    const holeCount = 10;
    const slotPitch = holeSpanW / holeCount;
    const tineGeo = makeRoundedBox(slotPitch * 0.34, L.combH * 0.86, 0.068 * S, 0.006 * S, 2, roleProfile.smoothness);
    for (let i = 0; i <= holeCount; i++) {
        const tx = -holeSpanW * 0.5 + i * slotPitch;
        const tine = makeMesh(`harmonica_comb_tine_${i + 1}`, tineGeo, matComb);
        tine.position.set(tx, 0, L.bodyD * 0.425);
        harmonicaHost.add(tine);
    }
    tineGeo.dispose();

    const mouthLipGeo = makeRoundedBox(L.bodyLen * 0.96, 0.014 * S, 0.042 * S, 0.005 * S, 2, roleProfile.smoothness);
    const lipTop = makeMesh('harmonica_mouth_lip_top', mouthLipGeo, matReed);
    lipTop.position.set(0, L.combH * 0.5 + 0.004 * S, L.bodyD * 0.44);
    const lipBot = makeMesh('harmonica_mouth_lip_bot', mouthLipGeo, matReed);
    lipBot.position.set(0, -(L.combH * 0.5 + 0.004 * S), L.bodyD * 0.44);
    harmonicaHost.add(lipTop, lipBot);
    mouthLipGeo.dispose();

    const reedY = L.combH * 0.5 + L.reedH * 0.5 - 0.002 * S;
    const reedGeo = makeRoundedBox(L.bodyLen * 0.985, L.reedH, L.bodyD * 0.94, 0.005 * S, 2, roleProfile.smoothness);
    const reedTop = markNamedPart(makeMesh('harmonica_reed_plate_top', reedGeo, matReed));
    reedTop.position.set(0, reedY, -0.006 * S);
    const reedBot = markNamedPart(makeMesh('harmonica_reed_plate_bot', reedGeo, matReed));
    reedBot.position.set(0, -reedY, -0.006 * S);
    harmonicaHost.add(reedTop, reedBot);
    reedGeo.dispose();

    const reedTongueGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.072 * S, 0.002 * S, 2, 2.2);
    for (let i = 0; i < 5; i++) {
        const rx = (-0.32 + i * 0.16) * L.bodyLen;
        const tongue = makeMesh(`harmonica_reed_tongue_${i + 1}`, reedTongueGeo, matReed);
        tongue.position.set(rx, reedY + L.reedH * 0.45, -L.bodyD * 0.24);
        tongue.rotation.x = 0.05;
        harmonicaHost.add(tongue);
    }
    reedTongueGeo.dispose();

    const uRear = -L.bodyD * 0.48;
    const uFront = L.bodyD * 0.37;
    const archBaseY = reedY + L.reedH * 0.36;
    const archPeakY = archBaseY + L.coverArchH;
    const archRearOpenY = archBaseY + L.coverArchH * 0.56;
    const coverProfileTop = [
        [uRear, archRearOpenY],
        [uRear + 0.035 * S, archPeakY * 0.96],
        [0, archPeakY],
        [uFront - 0.045 * S, archPeakY * 0.90],
        [uFront, archBaseY + 0.012 * S],
        [uFront, archBaseY],
        [uFront - 0.042 * S, archBaseY + L.coverArchH * 0.55],
        [0, archPeakY - L.coverWallT],
        [uRear + 0.030 * S, archRearOpenY - L.coverWallT * 0.6],
        [uRear, archRearOpenY - L.coverWallT]
    ];
    const coverGeoTop = makeBeveledExtrude(coverProfileTop, L.coverLen, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 3
    });
    const coverTop = markNamedPart(makeMesh('harmonica_cover_top', coverGeoTop, matCover));
    harmonicaHost.add(coverTop);

    const coverProfileBot = coverProfileTop.map(([u, v]) => [u, -v]).reverse();
    const coverGeoBot = makeBeveledExtrude(coverProfileBot, L.coverLen, 0.008 * S, {
        axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 3
    });
    const coverBot = markNamedPart(makeMesh('harmonica_cover_bot', coverGeoBot, matCover));
    harmonicaHost.add(coverBot);

    const matTopEngraving = makeCanvasDecal('mat_harmonica_cover_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.engraveInk;
        ctx2d.fillStyle = pal.engraveInk;
        ctx2d.lineWidth = 5;
        ctx2d.strokeRect(24, 18, w - 48, h - 36);
        ctx2d.lineWidth = 2.5;
        ctx2d.strokeRect(36, 30, w - 72, h - 60);
        ctx2d.font = 'bold 46px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('BLUES HARP', w * 0.5, h * 0.42, w - 120);
        ctx2d.font = 'bold 20px sans-serif';
        ctx2d.fillText('10-HOLE DIATONIC  ·  KEY OF C', w * 0.5, h * 0.72, w - 120);
        ctx2d.font = 'bold 18px monospace';
        for (let n = 1; n <= 10; n++) {
            const nx = 68 + ((n - 1) / 9) * (w - 136);
            ctx2d.fillText(String(n), nx, h * 0.88, 28);
        }
    }, { width: 512, height: 224, roughness: 0.35, metalness: 0.25 });
    mountSurfaceDecal('harmonica_cover_engraving', coverTop, matTopEngraving, [L.coverLen * 0.72, L.bodyD * 0.56], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', offsetUV: [0, 0.015 * S], parent: harmonicaHost
    });

    const flangeH = (archBaseY + L.coverArchH * 0.52) * 2;
    const flangeGeo = makeRoundedBox(L.flangeW, flangeH, L.bodyD * 0.80, 0.016 * S, 3, roleProfile.smoothness);
    const screwProfile = [
        [0, 0], [L.rScrew * 0.55, 0], [L.rScrew * 0.55, 0.012 * S],
        [L.rScrew, 0.014 * S], [L.rScrew, 0.024 * S], [L.rScrew * 0.72, 0.032 * S], [0, 0.034 * S]
    ];
    const screwGeo = makeLatheProfile(screwProfile, 16);
    const slotBarGeo = makeRoundedBox(L.rScrew * 1.45, 0.006 * S, 0.005 * S, 0.001 * S, 1, 2.0);

    for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const fx = sx * (L.coverLen * 0.5 + L.flangeW * 0.22);
        const flange = markNamedPart(makeMesh(`harmonica_end_flange_${sideTag}`, flangeGeo, matCover));
        flange.position.set(fx, 0, -0.012 * S);
        harmonicaHost.add(flange);

        for (const sy of [1, -1]) {
            const screw = makeMesh(`harmonica_cover_screw_${sideTag}_${sy > 0 ? 't' : 'b'}`, screwGeo, matReed);
            screw.position.set(fx, sy * (flangeH * 0.5 - 0.008 * S), 0.015 * S);
            if (sy < 0) screw.rotation.x = Math.PI;
            harmonicaHost.add(screw);

            const slotBar = makeMesh(`harmonica_screw_slot_${sideTag}_${sy > 0 ? 't' : 'b'}`, slotBarGeo, matDark);
            slotBar.position.set(fx, sy * (flangeH * 0.5 + 0.024 * S), 0.015 * S);
            slotBar.rotation.y = sx * 0.35;
            harmonicaHost.add(slotBar);
        }

        if (hasSideVents) {
            const vent = makeMesh(
                `harmonica_side_vent_${sideTag}`,
                makeRecessedPanel(0.022 * S, flangeH * 0.52, L.bodyD * 0.46, 0.008 * S, 0.012 * S, 0.003 * S, { upAxis: sx > 0 ? '+x' : '-x' }),
                matDark
            );
            vent.position.set(fx + sx * (L.flangeW * 0.5 - 0.004 * S), 0, -0.018 * S);
            harmonicaHost.add(vent);

            const collar = makeMesh(
                `harmonica_end_collar_${sideTag}`,
                makeRoundedBox(0.016 * S, flangeH * 0.72, L.bodyD * 0.62, 0.005 * S, 2, roleProfile.smoothness),
                matReed
            );
            collar.position.set(fx - sx * (L.flangeW * 0.42), 0, -0.012 * S);
            harmonicaHost.add(collar);
        }
    }
    flangeGeo.dispose();
    screwGeo.dispose();
    slotBarGeo.dispose();

    const pillarH = archRearOpenY * 2 - 0.006 * S;
    const pillarProfile = [
        [0, -pillarH * 0.5], [L.rPillar * 1.25, -pillarH * 0.5], [L.rPillar * 1.25, -pillarH * 0.38],
        [L.rPillar * 0.85, -pillarH * 0.25], [L.rPillar * 0.85, pillarH * 0.25],
        [L.rPillar * 1.25, pillarH * 0.38], [L.rPillar * 1.25, pillarH * 0.5], [0, pillarH * 0.5]
    ];
    const pillarGeo = makeLatheProfile(pillarProfile, 12);
    for (const [idx, px] of [-L.coverLen * 0.42, 0, L.coverLen * 0.42].entries()) {
        const pillar = makeMesh(`harmonica_rear_pillar_${idx + 1}`, pillarGeo, matReed);
        pillar.position.set(px, 0, uRear + 0.022 * S);
        harmonicaHost.add(pillar);
    }
    pillarGeo.dispose();

    if (hasSideVents) {
        const rearBoltGeo = makeLatheProfile([[0, 0], [0.010 * S, 0], [0.010 * S, 0.012 * S], [0, 0.015 * S]], 10);
        for (const [idx, bx] of [-0.30, -0.10, 0.10, 0.30].entries()) {
            const rBolt = makeMesh(`harmonica_rear_reed_bolt_${idx + 1}`, rearBoltGeo, matReed);
            rBolt.position.set(bx * L.bodyLen, reedY + L.reedH * 0.35, -L.bodyD * 0.39);
            harmonicaHost.add(rBolt);
        }
        rearBoltGeo.dispose();
    }

    let labelTopY = archPeakY + 0.06 * S;
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh(
            'showcase_plinth',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
            matPlinth
        ));
        plinth.position.set(0, L.plinthH * 0.5 + 0.024 * S, 0);
        animGroup.add(plinth);

        const footProfile = [
            [0, 0], [L.rFoot * 0.82, 0], [L.rFoot, 0.014 * S],
            [L.rFoot * 0.90, 0.030 * S], [0, 0.032 * S]
        ];
        const footGeo = makeLatheProfile(footProfile, 14);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matReed);
                foot.position.set(sx * (L.plinthW * 0.42), 0, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthTopY = L.plinthH + 0.024 * S;
        const velvetTray = markNamedPart(makeMesh(
            'showcase_velvet_tray',
            makeRoundedBox(L.plinthW - 0.10 * S, L.velvetH, L.plinthD - 0.10 * S, 0.010 * S, 2, roleProfile.smoothness),
            matVelvet
        ));
        velvetTray.position.set(0, plinthTopY + L.velvetH * 0.5 - 0.004 * S, 0);
        animGroup.add(velvetTray);

        const stageLed = makeMesh(
            'showcase_stage_led_strip',
            makeRoundedBox(L.plinthW * 0.54, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4),
            matGlow, false
        );
        stageLed.position.set(0, plinthTopY + L.velvetH - 0.006 * S, (L.plinthD - 0.10 * S) * 0.5 - 0.018 * S);
        animGroup.add(stageLed);

        const cradleGeo = makeRoundedBox(0.044 * S, L.cradleH, 0.13 * S, 0.012 * S, 2, roleProfile.smoothness);
        const padGeo = makeRoundedBox(0.052 * S, 0.022 * S, 0.145 * S, 0.006 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            const sideTag = sx > 0 ? 'l' : 'r';
            const cx = sx * (L.bodyLen * 0.30);
            const cradle = makeMesh(`showcase_cradle_${sideTag}`, cradleGeo, matReed);
            cradle.position.set(cx, plinthTopY + L.velvetH + L.cradleH * 0.5 - 0.016 * S, -0.01 * S);
            animGroup.add(cradle);

            const cPad = makeMesh(`showcase_cradle_pad_${sideTag}`, padGeo, matDark);
            cPad.position.set(cx, plinthTopY + L.velvetH + L.cradleH - 0.020 * S, -0.01 * S);
            cPad.rotation.x = 0.28;
            animGroup.add(cPad);
        }
        cradleGeo.dispose();
        padGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh(
            'showcase_plaque_bezel',
            makeRoundedBox(0.42 * S, 0.082 * S, 0.036 * S, 0.010 * S, 2, 2.5),
            matReed
        ));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);

        const matPlaque = makeCanvasDecal('mat_harmonica_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#14171E';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 34px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('BLUES HARMONICA', w * 0.5, h * 0.40, w - 48);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 20px sans-serif';
            ctx2d.fillText('10-HOLE DIATONIC · KEY OF C', w * 0.5, h * 0.74, w - 48);
        }, {
            width: 512, height: 128,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
            nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('showcase_plaque_face', plaqueHousing, matPlaque, [0.37 * S, 0.060 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const harmonicaCenterY = plinthTopY + L.velvetH + L.cradleH + archPeakY * 0.62;
        harmonicaHost.position.set(0, harmonicaCenterY, 0);
        harmonicaHost.rotation.set(0.28, 0, 0);
        labelTopY = harmonicaCenterY + archPeakY + 0.08 * S;

        addAutoCollider(plinth, { name: 'col_harmonica_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
    } else {
        const bumperGeo = makeRoundedBox(0.045 * S, 0.016 * S, 0.045 * S, 0.006 * S, 2, 2.4);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const bumper = makeMesh(`harmonica_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matDark);
                bumper.position.set(sx * (L.coverLen * 0.40), -archPeakY + 0.006 * S, sz * (L.bodyD * 0.24));
                harmonicaHost.add(bumper);
            }
        }
        bumperGeo.dispose();
        harmonicaHost.position.set(0, archPeakY + 0.010 * S, 0);
        labelTopY = archPeakY * 2 + 0.06 * S;
    }

    addSocket('label_anchor', animGroup, [0, labelTopY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('pickup_center', harmonicaHost, [0, 0, 0], [0, 0, 0], { provides: 'prop_small' });
    addAutoCollider(harmonicaHost, { name: 'col_harmonica_body', type: 'box', parentNode: harmonicaHost, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}