// Asset: wooden_kokeshi_doll | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Traditional Japanese turned-wood Kokeshi doll with articulated head peg, obi sash, floral decals, and optional lacquered display plinth & kanzashi hairpin.

export const meta = {
    id: 'wooden_kokeshi_doll',
    name: 'Wooden Kokeshi Doll',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.42, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'artisan_collectible'],
    sceneTags: ['kokeshi', 'wood', 'japan', 'craft', 'doll', 'collectible', 'cozy_artisan_wood', 'vinyl_chibi'],
    region: ['japan'],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'tsugaru_crimson', options: ['tsugaru_crimson', 'naruko_indigo', 'sakura_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        headRatio: { type: 'number', group: 'proportion', default: 1.0, min: 0.90, max: 1.15, step: 0.05 },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        hasKanzashi: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Tsugaru Crimson Hero',
            values: { colorway: 'tsugaru_crimson', accentColor: '', headRatio: 1.0, hasPedestal: true, hasKanzashi: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Minimalist Sakura Doll',
            values: { colorway: 'sakura_gold', accentColor: '', headRatio: 0.90, hasPedestal: false, hasKanzashi: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Naruko Collector',
            values: { colorway: 'naruko_indigo', accentColor: '', headRatio: 1.15, hasPedestal: true, hasKanzashi: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Lantern Glow Showcase',
            values: { colorway: 'tsugaru_crimson', accentColor: '#FF9E2C', headRatio: 1.05, hasPedestal: true, hasKanzashi: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Indigo Kanzashi Standalone',
            values: { colorway: 'naruko_indigo', accentColor: '#FF8A80', headRatio: 0.95, hasPedestal: false, hasKanzashi: true, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['lacquered_daruma_doll', 'wooden_tea_caddy_set', 'paper_folding_fan_stand', 'ceramic_maneki_neko'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds, makeStrutBetween,
        makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['tsugaru_crimson', 'naruko_indigo', 'sakura_gold'], 'tsugaru_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const headRatio = clamp(options.headRatio, 0.90, 1.15, 1.0);
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const hasKanzashi = options.hasKanzashi !== undefined ? Boolean(options.hasKanzashi) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, headRatio, hasPedestal, hasKanzashi, nightMode, scale: S });

    const PALETTES = {
        tsugaru_crimson: {
            wood: '#EBCBA0',
            kimono: '#B82E3A',
            obi: '#26436E',
            lacquer: '#1F1B20',
            brass: '#D4A24C',
            blossom: '#F7D6DA',
            glow: '#FF9E2C'
        },
        naruko_indigo: {
            wood: '#E6C394',
            kimono: '#2C4A7C',
            obi: '#B83A44',
            lacquer: '#1C1D24',
            brass: '#D9AE5A',
            blossom: '#F5E4B8',
            glow: '#FFB347'
        },
        sakura_gold: {
            wood: '#F0D5AF',
            kimono: '#D46A7E',
            obi: '#3D6B52',
            lacquer: '#281F22',
            brass: '#E0B254',
            blossom: '#FFF3E6',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.tsugaru_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        plinthW: 0.54 * S,
        plinthH: 0.072 * S,
        plinthD: 0.44 * S,
        footH: 0.026 * S,
        tatamiW: 0.42 * S,
        tatamiH: 0.022 * S,
        tatamiD: 0.34 * S,
        dollBaseY: hasPedestal ? 0.118 * S : 0,
        bodyH: 0.58 * S,
        rBodyBase: 0.136 * S,
        rBodyWaist: 0.118 * S,
        rBodyShoulder: 0.132 * S,
        rNeck: 0.056 * S,
        neckH: 0.075 * S,
        headH: 0.35 * S * headRatio,
        rHead: 0.195 * S * headRatio,
        obiY: 0.305 * S,
        obiH: 0.108 * S
    });

    const matWood = makeMat('mat_kokeshi_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.48, metalness: 0.02, hdrClearcoat: 0.38, microKind: 'wood', aoMode: 'warm'
    });
    const matKimono = makeMat('mat_kokeshi_kimono', 'primary_surface', {
        color: pal.kimono, roughness: 0.30, metalness: 0.04, hdrClearcoat: 0.72, microKind: 'wood', aoMode: 'warm'
    });
    const matLacquer = makeMat('mat_kokeshi_lacquer', 'secondary_trim', {
        color: pal.lacquer, roughness: 0.22, metalness: 0.06, hdrClearcoat: 0.82
    });
    const matObi = makeMat('mat_kokeshi_obi', 'cloth_accent', {
        color: pal.obi, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTatami = makeMat('mat_kokeshi_tatami', 'wood_natural', {
        color: '#C9B37E', roughness: 0.88, metalness: 0.0, microKind: 'woven_basket'
    });
    const matBrass = makeMat('mat_kokeshi_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBlossom = makeMat('mat_kokeshi_blossom', 'cloth_accent', {
        color: pal.blossom, roughness: 0.56, metalness: 0.02
    });
    const matCheek = makeMat('mat_kokeshi_cheek', 'organic_skin', {
        color: '#E87A78', roughness: 0.54, metalness: 0.0
    });
    const matPearlGlow = makeMat('mat_kokeshi_pearl', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matPlaque = makeCanvasDecal('mat_kokeshi_plaque', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#1B1618';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(10, 10, w - 20, h - 20);
        ctx2d.fillStyle = pal.kimono;
        ctx2d.fillRect(28, 30, 74, h - 60);
        ctx2d.strokeStyle = '#FFF3E0';
        ctx2d.lineWidth = 4;
        ctx2d.strokeRect(36, 38, 58, h - 76);
        ctx2d.fillStyle = '#FFF3E0';
        ctx2d.font = 'bold 34px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('木', 65, h * 0.52, 52);
        ctx2d.fillStyle = '#F6E8CE';
        ctx2d.font = 'bold 40px serif';
        ctx2d.textAlign = 'left';
        ctx2d.fillText('KOKESHI', 124, h * 0.42, w - 150);
        ctx2d.fillStyle = pal.brass;
        ctx2d.font = '600 22px sans-serif';
        ctx2d.fillText('TRADITIONAL WOODCRAFT', 124, h * 0.72, w - 150);
    }, {
        width: 512, height: 160, roughness: 0.34, metalness: 0.18,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    const matFloralFront = makeCanvasDecal('mat_kokeshi_floral_front', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const drawBlossom = (cx, cy, rOuter, petalCol, coreCol) => {
            for (let i = 0; i < 5; i++) {
                const a = (i * Math.PI * 2) / 5 - Math.PI * 0.5;
                ctx2d.save();
                ctx2d.translate(cx + Math.cos(a) * rOuter * 0.54, cy + Math.sin(a) * rOuter * 0.54);
                ctx2d.rotate(a);
                ctx2d.fillStyle = petalCol;
                ctx2d.beginPath();
                ctx2d.ellipse(0, 0, rOuter * 0.48, rOuter * 0.34, 0, 0, Math.PI * 2);
                ctx2d.fill();
                ctx2d.strokeStyle = '#8A1C24';
                ctx2d.lineWidth = 4;
                ctx2d.stroke();
                ctx2d.restore();
            }
            ctx2d.fillStyle = coreCol;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
            ctx2d.fill();
        };
        ctx2d.strokeStyle = '#3B6E4C';
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.20, h * 0.84);
        ctx2d.quadraticCurveTo(w * 0.48, h * 0.56, w * 0.78, h * 0.22);
        ctx2d.stroke();
        ctx2d.fillStyle = '#3B6E4C';
        for (const [lx, ly, rot] of [[0.34, 0.72, -0.6], [0.64, 0.44, 0.5], [0.28, 0.48, -0.9], [0.72, 0.68, 0.8]]) {
            ctx2d.save();
            ctx2d.translate(w * lx, h * ly);
            ctx2d.rotate(rot);
            ctx2d.beginPath();
            ctx2d.ellipse(0, 0, 38, 16, 0, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.restore();
        }
        drawBlossom(w * 0.50, h * 0.46, 86, '#FFF2E6', '#D4A24C');
        drawBlossom(w * 0.28, h * 0.28, 52, '#F7B7C0', '#D4A24C');
        drawBlossom(w * 0.72, h * 0.72, 56, '#F7B7C0', '#D4A24C');
        ctx2d.fillStyle = '#D4A24C';
        for (const [dx, dy, dr] of [[0.18, 0.62, 8], [0.82, 0.42, 9], [0.46, 0.84, 7], [0.64, 0.18, 7]]) {
            ctx2d.beginPath();
            ctx2d.arc(w * dx, h * dy, dr, 0, Math.PI * 2);
            ctx2d.fill();
        }
    }, { width: 512, height: 512, roughness: 0.36, metalness: 0.06, transparent: true });

    const matFloralBack = makeCanvasDecal('mat_kokeshi_floral_back', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.46, 110, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#B82E3A';
        ctx2d.fillRect(w * 0.36, h * 0.32, w * 0.28, h * 0.28);
        ctx2d.strokeStyle = '#FFF3E0';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(w * 0.39, h * 0.35, w * 0.22, h * 0.22);
        ctx2d.fillStyle = '#FFF3E0';
        ctx2d.font = 'bold 64px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('匠', w * 0.5, h * 0.47, 110);
    }, { width: 512, height: 512, roughness: 0.38, metalness: 0.08, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.tsugaru_crimson;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_kokeshi_wood) matByName.mat_kokeshi_wood.color.set(p.wood);
        if (matByName.mat_kokeshi_kimono) matByName.mat_kokeshi_kimono.color.set(p.kimono);
        if (matByName.mat_kokeshi_obi) matByName.mat_kokeshi_obi.color.set(p.obi);
        if (matByName.mat_kokeshi_lacquer) matByName.mat_kokeshi_lacquer.color.set(p.lacquer);
        if (matByName.mat_kokeshi_brass) matByName.mat_kokeshi_brass.color.set(p.brass);
        if (matByName.mat_kokeshi_blossom) matByName.mat_kokeshi_blossom.color.set(p.blossom);
        if (matByName.mat_kokeshi_pearl) {
            matByName.mat_kokeshi_pearl.color.set(g);
            setDayEmissive(matByName.mat_kokeshi_pearl, g, 0.12);
            setNightEmissive(matByName.mat_kokeshi_pearl, g, 1.45);
        }
        if (matByName.mat_kokeshi_plaque) {
            setDayEmissive(matByName.mat_kokeshi_plaque, g, 0.08);
            setNightEmissive(matByName.mat_kokeshi_plaque, g, 0.95);
        }
    });

    if (hasPedestal) {
        const plinthBase = markNamedPart(makeMesh(
            'kokeshi_plinth_base',
            makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.020 * S, 3, roleProfile.smoothness),
            matLacquer
        ));
        plinthBase.position.set(0, 0.018 * S + L.plinthH * 0.5, 0);
        animGroup.add(plinthBase);

        const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`kokeshi_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.37));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plinthLip = makeMesh(
            'kokeshi_plinth_lip',
            makeRoundedBox(L.plinthW - 0.048 * S, 0.018 * S, L.plinthD - 0.048 * S, 0.008 * S, 2, roleProfile.smoothness),
            matBrass
        );
        plinthLip.position.set(0, 0.095 * S, 0);
        animGroup.add(plinthLip);

        const tatamiMat = markNamedPart(makeMesh(
            'kokeshi_tatami_mat',
            makeRoundedBox(L.tatamiW, L.tatamiH, L.tatamiD, 0.009 * S, 2, roleProfile.smoothness),
            matTatami
        ));
        tatamiMat.position.set(0, 0.112 * S, 0);
        animGroup.add(tatamiMat);

        const borderGeo = makeRoundedBox(0.032 * S, L.tatamiH + 0.004 * S, L.tatamiD - 0.008 * S, 0.006 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            const border = makeMesh(`kokeshi_tatami_border_${sx > 0 ? 'l' : 'r'}`, borderGeo, matObi);
            border.position.set(sx * (L.tatamiW * 0.5 - 0.018 * S), 0.112 * S, 0);
            animGroup.add(border);
        }
        borderGeo.dispose();

        const plaqueBezel = markNamedPart(makeMesh(
            'kokeshi_plaque_bezel',
            makeRoundedBox(0.23 * S, 0.064 * S, 0.028 * S, 0.008 * S, 2, roleProfile.smoothness),
            matBrass
        ));
        mountOnBounds(plaqueBezel, plinthBase, '+z', 0.010 * S, [0, 0, 0], animGroup);
        mountSurfaceDecal('kokeshi_plaque_face', plaqueBezel, matPlaque, [0.198 * S, 0.048 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    const bodyProfile = [
        [0, 0],
        [L.rBodyBase * 0.94, 0],
        [L.rBodyBase, 0.024 * S],
        [0.132 * S, 0.11 * S],
        [0.125 * S, 0.20 * S],
        [L.rBodyWaist, 0.29 * S],
        [0.123 * S, 0.38 * S],
        [L.rBodyShoulder, 0.47 * S],
        [0.126 * S, 0.525 * S],
        [0.104 * S, 0.558 * S],
        [0.068 * S, L.bodyH],
        [0, L.bodyH]
    ];
    const kokeshiBody = markNamedPart(makeMesh('kokeshi_body', makeLatheProfile(bodyProfile, 28, null, 38), matKimono));
    kokeshiBody.position.set(0, L.dollBaseY, 0);
    animGroup.add(kokeshiBody);

    const footRingProfile = [
        [0, 0],
        [L.rBodyBase + 0.008 * S, 0],
        [L.rBodyBase + 0.009 * S, 0.022 * S],
        [L.rBodyBase - 0.004 * S, 0.036 * S],
        [0, 0.036 * S]
    ];
    const footRing = markNamedPart(makeMesh('kokeshi_foot_ring', makeLatheProfile(footRingProfile, 28, null, 34), matLacquer));
    footRing.position.set(0, L.dollBaseY, 0);
    animGroup.add(footRing);

    const latheRingSpecs = [
        ['kokeshi_lathe_ring_bot', 0.062 * S, 0.134 * S, 0.0085 * S, matBrass],
        ['kokeshi_lathe_ring_mid', 0.232 * S, 0.123 * S, 0.0080 * S, matBrass],
        ['kokeshi_lathe_ring_top', 0.468 * S, 0.131 * S, 0.0085 * S, matLacquer]
    ];
    for (const [rName, rY, rMaj, rMin, rMat] of latheRingSpecs) {
        const ringGeo = new THREE.TorusGeometry(rMaj, rMin, 8, 28);
        const ringMesh = makeMesh(rName, ringGeo, rMat);
        ringMesh.rotation.x = Math.PI * 0.5;
        ringMesh.position.set(0, L.dollBaseY + rY, 0);
        animGroup.add(ringMesh);
        ringGeo.dispose();
    }

    const obiProfile = [
        [0, -L.obiH * 0.5],
        [L.rBodyWaist + 0.004 * S, -L.obiH * 0.5],
        [L.rBodyWaist + 0.014 * S, -L.obiH * 0.34],
        [L.rBodyWaist + 0.016 * S, 0],
        [L.rBodyWaist + 0.015 * S, L.obiH * 0.34],
        [L.rBodyWaist + 0.006 * S, L.obiH * 0.5],
        [0, L.obiH * 0.5]
    ];
    const obiBand = markNamedPart(makeMesh('kokeshi_obi_band', makeLatheProfile(obiProfile, 28, null, 36), matObi));
    obiBand.position.set(0, L.dollBaseY + L.obiY, 0);
    animGroup.add(obiBand);

    const obijimeGeo = new THREE.TorusGeometry(L.rBodyWaist + 0.016 * S, 0.0075 * S, 8, 28);
    const obijimeCord = makeMesh('kokeshi_obijime_cord', obijimeGeo, matBrass);
    obijimeCord.rotation.x = Math.PI * 0.5;
    obijimeCord.position.set(0, L.dollBaseY + L.obiY, 0);
    animGroup.add(obijimeCord);
    obijimeGeo.dispose();

    const obidomeBezel = markNamedPart(makeMesh(
        'kokeshi_obidome_bezel',
        makeRoundedBox(0.048 * S, 0.036 * S, 0.022 * S, 0.009 * S, 2, roleProfile.smoothness),
        matBrass
    ));
    obidomeBezel.position.set(0, L.dollBaseY + L.obiY, L.rBodyWaist + 0.020 * S);
    animGroup.add(obidomeBezel);

    const obidomePearlGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    const obidomePearl = makeMesh('kokeshi_obidome_pearl', obidomePearlGeo, matPearlGlow, false);
    obidomePearl.position.set(0, L.dollBaseY + L.obiY, L.rBodyWaist + 0.030 * S);
    animGroup.add(obidomePearl);
    obidomePearlGeo.dispose();

    const obiBackPad = markNamedPart(makeMesh(
        'kokeshi_obi_back_pad',
        makeRoundedBox(0.118 * S, 0.112 * S, 0.044 * S, 0.018 * S, 3, roleProfile.smoothness),
        matObi
    ));
    obiBackPad.position.set(0, L.dollBaseY + L.obiY + 0.004 * S, -(L.rBodyWaist + 0.022 * S));
    animGroup.add(obiBackPad);

    const obiBackKnot = makeMesh(
        'kokeshi_obi_back_knot',
        makeRoundedBox(0.036 * S, 0.056 * S, 0.034 * S, 0.010 * S, 2, roleProfile.smoothness),
        matBrass
    );
    obiBackKnot.position.set(0, L.dollBaseY + L.obiY + 0.004 * S, -(L.rBodyWaist + 0.036 * S));
    animGroup.add(obiBackKnot);

    const collarYTop = L.dollBaseY + L.bodyH - 0.012 * S;
    const collarYBot = L.dollBaseY + 0.425 * S;
    const collarL = makeMesh('kokeshi_collar_l', makeTaperedTube([
        [0.056 * S, collarYTop, 0.044 * S],
        [0.048 * S, collarYTop - 0.048 * S, 0.112 * S],
        [0.008 * S, collarYBot, 0.132 * S]
    ], [0.016 * S, 0.018 * S, 0.016 * S], 12, 8, { profile: 'strap', aspect: 0.45, widthHint: [1, 0, 0] }), matBlossom);
    const collarR = makeMesh('kokeshi_collar_r', makeTaperedTube([
        [-0.056 * S, collarYTop, 0.044 * S],
        [-0.048 * S, collarYTop - 0.048 * S, 0.112 * S],
        [-0.002 * S, collarYBot - 0.006 * S, 0.128 * S]
    ], [0.016 * S, 0.018 * S, 0.016 * S], 12, 8, { profile: 'strap', aspect: 0.45, widthHint: [1, 0, 0] }), matBlossom);
    const underCollar = makeMesh('kokeshi_under_collar', makeTaperedTube([
        [-0.044 * S, collarYTop + 0.004 * S, 0.054 * S],
        [0, collarYBot + 0.022 * S, 0.124 * S],
        [0.044 * S, collarYTop + 0.004 * S, 0.054 * S]
    ], [0.012 * S, 0.013 * S, 0.012 * S], 12, 8, { profile: 'strap', aspect: 0.45 }), matWood);
    animGroup.add(collarL, collarR, underCollar);

    mountSurfaceDecal('kokeshi_kimono_decal_front', kokeshiBody, matFloralFront, [0.165 * S, 0.165 * S], {
        face: '+z', offsetUV: [0, -0.145 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('kokeshi_kimono_decal_back', kokeshiBody, matFloralBack, [0.135 * S, 0.135 * S], {
        face: '-z', offsetUV: [0, -0.145 * S], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    const neckProfile = [
        [0, 0],
        [L.rNeck * 1.12, 0],
        [L.rNeck, L.neckH * 0.45],
        [L.rNeck * 1.06, L.neckH],
        [0, L.neckH]
    ];
    const neckPeg = markNamedPart(makeMesh('kokeshi_neck_peg', makeLatheProfile(neckProfile, 20, null, 32), matWood));
    neckPeg.position.set(0, L.dollBaseY + L.bodyH - 0.022 * S, 0);
    animGroup.add(neckPeg);

    const headPivotY = L.dollBaseY + L.bodyH + 0.022 * S;
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, headPivotY, 0], {
        role: 'head_look',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 12], y: [-35, 35], z: [-10, 10] },
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.65, swayAmpDeg: 4, swayHz: 0.5 }
    }));

    const headProfile = [
        [0, 0],
        [L.rHead * 0.50, 0.008 * L.headH],
        [L.rHead * 0.80, 0.10 * L.headH],
        [L.rHead * 0.96, 0.25 * L.headH],
        [L.rHead * 1.00, 0.45 * L.headH],
        [L.rHead * 0.96, 0.66 * L.headH],
        [L.rHead * 0.82, 0.83 * L.headH],
        [L.rHead * 0.52, 0.95 * L.headH],
        [0, L.headH]
    ];
    const kokeshiHead = markNamedPart(makeMesh('kokeshi_head', makeLatheProfile(headProfile, 30, null, 45), matWood));
    headPivot.add(kokeshiHead);

    const hairCapProfile = [
        [0, 0.56 * L.headH],
        [L.rHead * 0.96 + 0.010 * S, 0.56 * L.headH],
        [L.rHead * 0.98 + 0.011 * S, 0.68 * L.headH],
        [L.rHead * 0.84 + 0.012 * S, 0.85 * L.headH],
        [L.rHead * 0.54 + 0.011 * S, 0.97 * L.headH],
        [0, 1.035 * L.headH]
    ];
    const hairCap = markNamedPart(makeMesh('kokeshi_hair_cap', makeLatheProfile(hairCapProfile, 30, null, 42), matLacquer));
    headPivot.add(hairCap);

    const hairBackBob = makeMesh(
        'kokeshi_hair_back_bob',
        makeRoundedBox(L.rHead * 1.72, L.headH * 0.58, L.rHead * 0.84, 0.045 * S * headRatio, 3, 2.3),
        matLacquer
    );
    hairBackBob.position.set(0, L.headH * 0.42, -L.rHead * 0.56);
    headPivot.add(hairBackBob);

    const bangCenter = makeMesh(
        'kokeshi_hair_bang_c',
        makeRoundedBox(L.rHead * 0.78, L.headH * 0.20, 0.036 * S * headRatio, 0.012 * S * headRatio, 2, 2.4),
        matLacquer
    );
    bangCenter.position.set(0, L.headH * 0.72, L.rHead * 0.82);
    bangCenter.rotation.x = -0.32;
    headPivot.add(bangCenter);

    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sideBang = makeMesh(
            `kokeshi_hair_bang_${tag}`,
            makeRoundedBox(L.rHead * 0.46, L.headH * 0.22, 0.036 * S * headRatio, 0.012 * S * headRatio, 2, 2.4),
            matLacquer
        );
        sideBang.position.set(sgn * L.rHead * 0.52, L.headH * 0.68, L.rHead * 0.70);
        sideBang.rotation.set(-0.24, sgn * 0.56, -sgn * 0.14);
        headPivot.add(sideBang);

        const sideLock = makeMesh(
            `kokeshi_hair_side_${tag}`,
            makeTaperedTube([
                [sgn * L.rHead * 0.90, L.headH * 0.66, L.rHead * 0.16],
                [sgn * L.rHead * 0.96, L.headH * 0.40, L.rHead * 0.14],
                [sgn * L.rHead * 0.82, L.headH * 0.14, L.rHead * 0.06]
            ], [0.032 * S * headRatio, 0.036 * S * headRatio, 0.024 * S * headRatio], 12, 10, { profile: 'round' }),
            matLacquer
        );
        headPivot.add(sideLock);

        const eyeArc = makeMesh(
            `kokeshi_eye_${tag}`,
            makeTaperedTube([
                [sgn * (0.038 * S * headRatio), L.headH * 0.44, L.rHead * 0.955],
                [sgn * (0.068 * S * headRatio), L.headH * 0.475, L.rHead * 0.935],
                [sgn * (0.098 * S * headRatio), L.headH * 0.435, L.rHead * 0.885]
            ], [0.0055 * S * headRatio, 0.0085 * S * headRatio, 0.0050 * S * headRatio], 10, 8, { profile: 'round' }),
            matLacquer
        );
        headPivot.add(eyeArc);

        const browArc = makeMesh(
            `kokeshi_brow_${tag}`,
            makeTaperedTube([
                [sgn * (0.036 * S * headRatio), L.headH * 0.565, L.rHead * 0.925],
                [sgn * (0.068 * S * headRatio), L.headH * 0.59, L.rHead * 0.905],
                [sgn * (0.096 * S * headRatio), L.headH * 0.555, L.rHead * 0.855]
            ], [0.0040 * S * headRatio, 0.0055 * S * headRatio, 0.0038 * S * headRatio], 8, 6, { profile: 'round' }),
            matLacquer
        );
        headPivot.add(browArc);

        const cheekGeo = new THREE.SphereGeometry(0.026 * S * headRatio, 10, 8);
        const cheek = makeMesh(`kokeshi_cheek_${tag}`, cheekGeo, matCheek, false);
        cheek.scale.set(1.15, 0.78, 0.32);
        cheek.position.set(sgn * (0.102 * S * headRatio), L.headH * 0.355, L.rHead * 0.865);
        cheek.rotation.y = sgn * 0.52;
        headPivot.add(cheek);
        cheekGeo.dispose();

        if (idx === 0) {
            const mouthGeo = new THREE.SphereGeometry(0.015 * S * headRatio, 10, 8);
            const mouth = makeMesh('kokeshi_mouth', mouthGeo, matKimono, false);
            mouth.scale.set(1.25, 0.72, 0.36);
            mouth.position.set(0, L.headH * 0.255, L.rHead * 0.945);
            headPivot.add(mouth);
            mouthGeo.dispose();
        }
    }

    const crownRingGeo = new THREE.TorusGeometry(0.056 * S * headRatio, 0.0085 * S * headRatio, 8, 22);
    const crownRing = makeMesh('kokeshi_crown_ring', crownRingGeo, matKimono);
    crownRing.rotation.x = Math.PI * 0.5;
    crownRing.position.set(0, L.headH * 1.02, -0.012 * S * headRatio);
    headPivot.add(crownRing);
    crownRingGeo.dispose();

    const crownBeadGeo = new THREE.SphereGeometry(0.018 * S * headRatio, 10, 8);
    const crownBead = makeMesh('kokeshi_crown_bead', crownBeadGeo, matBrass);
    crownBead.position.set(0, L.headH * 1.03, -0.012 * S * headRatio);
    headPivot.add(crownBead);
    crownBeadGeo.dispose();

    if (hasKanzashi) {
        const bunGeo = new THREE.SphereGeometry(0.072 * S * headRatio, 16, 12);
        const hairBun = markNamedPart(makeMesh('kokeshi_hair_bun', bunGeo, matLacquer));
        hairBun.scale.set(1.0, 0.86, 1.0);
        hairBun.position.set(0, L.headH * 1.06, -0.025 * S * headRatio);
        headPivot.add(hairBun);
        bunGeo.dispose();

        const bunCordGeo = new THREE.TorusGeometry(0.054 * S * headRatio, 0.010 * S * headRatio, 8, 22);
        const bunCord = makeMesh('kokeshi_bun_cord', bunCordGeo, matKimono);
        bunCord.rotation.x = Math.PI * 0.5;
        bunCord.position.set(0, L.headH * 1.025, -0.025 * S * headRatio);
        headPivot.add(bunCord);
        bunCordGeo.dispose();

        makeStrutBetween(
            'kokeshi_kanzashi_pin',
            [-0.125 * S * headRatio, L.headH * 1.03, -0.032 * S * headRatio],
            [0.145 * S * headRatio, L.headH * 1.11, -0.018 * S * headRatio],
            [0.005 * S * headRatio, 0.007 * S * headRatio],
            matBrass,
            { parent: headPivot }
        );

        const flowerCenter = [0.138 * S * headRatio, L.headH * 0.78, L.rHead * 0.54];
        const petalGeo = makeRoundedBox(0.026 * S * headRatio, 0.044 * S * headRatio, 0.012 * S * headRatio, 0.006 * S * headRatio, 2, 2.3);
        for (let i = 0; i < 5; i++) {
            const ang = (i * Math.PI * 2) / 5;
            const petal = makeMesh(`kokeshi_kanzashi_petal_${i}`, petalGeo, matBlossom);
            petal.position.set(
                flowerCenter[0] + Math.cos(ang) * 0.024 * S * headRatio,
                flowerCenter[1] + Math.sin(ang) * 0.024 * S * headRatio,
                flowerCenter[2]
            );
            petal.rotation.set(0.18, 0.62, ang - Math.PI * 0.5);
            headPivot.add(petal);
        }
        petalGeo.dispose();

        const stamenGeo = new THREE.SphereGeometry(0.015 * S * headRatio, 10, 8);
        const stamen = markNamedPart(makeMesh('kokeshi_kanzashi_pearl', stamenGeo, matPearlGlow, false));
        stamen.position.set(flowerCenter[0] + 0.006 * S * headRatio, flowerCenter[1], flowerCenter[2] + 0.010 * S * headRatio);
        headPivot.add(stamen);
        stamenGeo.dispose();

        const dropGeo = new THREE.SphereGeometry(0.009 * S * headRatio, 8, 6);
        for (let d = 0; d < 3; d++) {
            const drop = makeMesh(`kokeshi_kanzashi_drop_${d}`, dropGeo, d === 2 ? matKimono : matBrass);
            drop.position.set(
                flowerCenter[0] + 0.018 * S * headRatio,
                flowerCenter[1] - (0.046 + d * 0.026) * S * headRatio,
                flowerCenter[2] - 0.004 * S * headRatio
            );
            headPivot.add(drop);
        }
        dropGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tail = makeMesh(
                `kokeshi_obi_ribbon_${sgn > 0 ? 'l' : 'r'}`,
                makeTaperedTube([
                    [sgn * 0.018 * S, L.dollBaseY + L.obiY - 0.012 * S, -(L.rBodyWaist + 0.032 * S)],
                    [sgn * 0.046 * S, L.dollBaseY + L.obiY - 0.088 * S, -(L.rBodyWaist + 0.042 * S)],
                    [sgn * 0.056 * S, L.dollBaseY + L.obiY - 0.145 * S, -(L.rBodyWaist + 0.030 * S)]
                ], [0.016 * S, 0.019 * S, 0.014 * S], 10, 8, { profile: 'strap', aspect: 0.35, widthHint: [1, 0, 0] }),
                matKimono
            );
            animGroup.add(tail);
        }
    }

    const topY = headPivotY + (hasKanzashi ? L.headH * 1.16 : L.headH * 1.05);
    addSocket('label_anchor', animGroup, [0, topY + 0.12 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('head_top', headPivot, [0, L.headH + 0.015 * S, 0], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });

    addAutoCollider(animGroup, { name: 'col_kokeshi_main', type: 'box', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(headPivot, { name: 'col_kokeshi_head', type: 'sphere', parentNode: headPivot, layer: 'prop' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}