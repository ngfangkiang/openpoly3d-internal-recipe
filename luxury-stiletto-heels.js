// Asset: luxury_stiletto_heels | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'luxury_stiletto_heels',
    name: 'Luxury Stiletto High Heels Showcase',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'product_display', 'fashion_footwear'],
    sceneTags: ['fashion', 'footwear', 'high_heels', 'stiletto', 'luxury', 'ecommerce', 'boutique', 'showcase'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_patent', options: ['crimson_patent', 'obsidian_gold', 'champagne_satin', 'emerald_velvet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        heelHeight: { type: 'number', group: 'proportion', default: 0.34, min: 0.24, max: 0.44, step: 0.04 },
        hasAnkleStrap: { type: 'boolean', group: 'structure', default: true },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Boutique Stiletto', values: { colorway: 'crimson_patent', accentColor: '', heelHeight: 0.34, hasAnkleStrap: true, hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Obsidian Kitten Pump', values: { colorway: 'obsidian_gold', accentColor: '', heelHeight: 0.24, hasAnkleStrap: false, hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Champagne Runway', values: { colorway: 'champagne_satin', accentColor: '', heelHeight: 0.44, hasAnkleStrap: true, hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Emerald Night Display', values: { colorway: 'emerald_velvet', accentColor: '#FF9E2C', heelHeight: 0.36, hasAnkleStrap: true, hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Strapless Pump', values: { colorway: 'obsidian_gold', accentColor: '#C93B4B', heelHeight: 0.40, hasAnkleStrap: false, hasPedestal: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['designer_leather_handbag', 'luxury_perfume_flacon', 'boutique_velvet_display_bust', 'chrome_sunglasses_showcase'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        makeFaceted, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_patent', 'obsidian_gold', 'champagne_satin', 'emerald_velvet'], 'crimson_patent');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const heelHeight = clamp(options.heelHeight, 0.24, 0.44, 0.34);
    const hasAnkleStrap = options.hasAnkleStrap !== undefined ? Boolean(options.hasAnkleStrap) : true;
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, heelHeight, hasAnkleStrap, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        crimson_patent: { upper: '#B81D33', outsole: '#8F1124', insole: '#F6E6D4', metal: '#D4A24C', velvet: '#272028', stone: '#EAE3DA', gem: '#FFF4E0', glow: '#FF9E2C', upperRough: 0.16, clearcoat: 0.92 },
        obsidian_gold: { upper: '#22252C', outsole: '#C92A3E', insole: '#E8D8C8', metal: '#E0B45A', velvet: '#341C24', stone: '#DDD7CE', gem: '#FFD9A0', glow: '#FF9E2C', upperRough: 0.18, clearcoat: 0.88 },
        champagne_satin: { upper: '#E5CFAF', outsole: '#B8895A', insole: '#FFF6EA', metal: '#D8B266', velvet: '#2A2F3A', stone: '#F0ECE6', gem: '#E8F7FF', glow: '#FFE0A3', upperRough: 0.34, clearcoat: 0.45 },
        emerald_velvet: { upper: '#1B664A', outsole: '#16362B', insole: '#F0E4D2', metal: '#D4A24C', velvet: '#201E28', stone: '#E4DFD8', gem: '#9CF5D0', glow: '#3FB950', upperRough: 0.72, clearcoat: 0.12 }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_patent;
    const glowHex = resolveHex(accentColor, pal.glow);

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        heelH: heelHeight * S,
        shoeL: 0.68 * S,
        soleThick: 0.024 * S,
        counterH: 0.175 * S,
        plinthW: 1.06 * S,
        plinthH: 0.14 * S,
        plinthD: 0.86 * S,
        padH: 0.042 * S,
        rStilettoTop: 0.056 * S,
        rStilettoBot: 0.015 * S,
        rOrbit: 0.61 * S,
        hasAnkleStrap,
        hasPedestal
    });

    const shoeBaseY = hasPedestal ? (L.plinthH + L.padH - 0.004 * S) : 0;

    const matUpper = makeMat('mat_heel_upper', 'primary_surface', {
        color: pal.upper, roughness: pal.upperRough, metalness: 0.06,
        hdrClearcoat: pal.clearcoat, hdrClearcoatRoughness: 0.10, microKind: colorway === 'emerald_velvet' ? 'cloth_fold' : 'leather'
    });
    const matOutsole = makeMat('mat_heel_outsole', 'secondary_trim', {
        color: pal.outsole, roughness: 0.14, metalness: 0.08, hdrClearcoat: 0.86, hdrClearcoatRoughness: 0.08
    });
    const matInsole = makeMat('mat_heel_insole', 'cloth_accent', {
        color: pal.insole, roughness: 0.62, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_heel_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
    });
    const matTip = makeMat('mat_heel_tip', 'secondary_trim', {
        color: '#2B2F36', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matGem = makeMat('mat_heel_gem', 'glass_clear', {
        color: pal.gem, roughness: 0.08, metalness: 0.18, hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.04
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.78, metalness: 0.04, microKind: 'stone'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_showcase_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matInsoleCrest = makeCanvasDecal('mat_insole_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 8;
        ctx2d.strokeRect(18, 18, w - 36, h - 36);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 42px serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText('MAISON', w * 0.5, h * 0.40, w - 64);
        ctx2d.font = '600 26px sans-serif';
        ctx2d.fillText('POLY3D', w * 0.5, h * 0.68, w - 64);
    }, { width: 256, height: 128, roughness: 0.26, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_patent;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_heel_upper) {
            matByName.mat_heel_upper.color.set(p.upper);
            setBasePbr(matByName.mat_heel_upper, { roughness: p.upperRough });
        }
        if (matByName.mat_heel_outsole) matByName.mat_heel_outsole.color.set(p.outsole);
        if (matByName.mat_heel_insole) matByName.mat_heel_insole.color.set(p.insole);
        if (matByName.mat_heel_hardware) matByName.mat_heel_hardware.color.set(p.metal);
        if (matByName.mat_heel_gem) matByName.mat_heel_gem.color.set(p.gem);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_showcase_glow) {
            matByName.mat_showcase_glow.color.set(g);
            setDayEmissive(matByName.mat_showcase_glow, g, 0.25);
            setNightEmissive(matByName.mat_showcase_glow, g, 1.45);
        }
    });

    const evalSoleY = (u) => {
        if (u <= 0.22) return L.heelH * (1 - 0.04 * (u / 0.22));
        if (u < 0.68) {
            const t = (u - 0.22) / 0.46;
            const s = t * t * (3 - 2 * t);
            return (L.heelH * 0.96) * (1 - s) + (L.soleThick * 0.5) * s;
        }
        if (u <= 0.88) return L.soleThick * 0.5;
        const t = (u - 0.88) / 0.12;
        return L.soleThick * 0.5 + 0.022 * S * t * t;
    };

    const evalFootHalfW = (u) => {
        const stops = [
            [0.00, 0.048], [0.12, 0.084], [0.24, 0.078], [0.38, 0.060],
            [0.54, 0.078], [0.72, 0.112], [0.85, 0.086], [0.95, 0.044], [1.00, 0.015]
        ];
        for (let i = 0; i < stops.length - 1; i++) {
            const [u0, w0] = stops[i];
            const [u1, w1] = stops[i + 1];
            if (u >= u0 && u <= u1) {
                const t = (u - u0) / Math.max(1e-4, u1 - u0);
                return (w0 + (w1 - w0) * t) * S;
            }
        }
        return 0.015 * S;
    };

    const soleProfile = [
        [-1.0, -0.35], [-0.88, -0.95], [0.0, -1.0], [0.88, -0.95], [1.0, -0.35],
        [0.95, 0.72], [0.65, 1.0], [0.0, 1.0], [-0.65, 1.0], [-0.95, 0.72]
    ];

    const vampProfile = [
        [-1.0, -0.18], [-0.94, 0.35], [-0.72, 0.82], [-0.36, 0.98], [0.0, 1.0],
        [0.36, 0.98], [0.72, 0.82], [0.94, 0.35], [1.0, -0.18], [0.70, -0.22], [0.0, -0.22], [-0.70, -0.22]
    ];

    const uCupProfile = [];
    const cupSeg = 10;
    const rOut = 1.0;
    const rIn = 0.80;
    for (let i = 0; i <= cupSeg; i++) {
        const ang = (-108 + (216 * i) / cupSeg) * (Math.PI / 180);
        uCupProfile.push([Math.sin(ang) * rOut, -Math.cos(ang) * rOut]);
    }
    for (let i = cupSeg; i >= 0; i--) {
        const ang = (-108 + (216 * i) / cupSeg) * (Math.PI / 180);
        uCupProfile.push([Math.sin(ang) * rIn, -Math.cos(ang) * rIn]);
    }

    const bucklePts = [[-0.022 * S, -0.026 * S], [0.022 * S, -0.026 * S], [0.022 * S, 0.026 * S], [-0.022 * S, 0.026 * S]];
    const buckleHole = [[-0.013 * S, -0.017 * S], [0.013 * S, -0.017 * S], [0.013 * S, 0.017 * S], [-0.013 * S, 0.017 * S]];

    const buildSingleHeel = (tag, sideSign, posXZ, rotY) => {
        const shoeGrp = markNamedPart(makeGroup(`high_heel_${tag}`));
        shoeGrp.position.set(posXZ[0], shoeBaseY, posXZ[1]);
        shoeGrp.rotation.y = rotY;
        animGroup.add(shoeGrp);

        const solePath = [];
        const soleStations = [];
        const insolePath = [];
        const insoleStations = [];
        const steps = 14;
        for (let i = 0; i <= steps; i++) {
            const u = i / steps;
            const z = (-0.30 + u * L.shoeL / S) * S;
            const y = evalSoleY(u);
            const hw = evalFootHalfW(u);
            solePath.push([0, y, z]);
            soleStations.push({ t: u, profile: soleProfile, scaleX: hw, scaleY: L.soleThick * 0.52 });
            insolePath.push([0, y + L.soleThick * 0.68, z]);
            insoleStations.push({ t: u, profile: soleProfile, scaleX: hw * 0.88, scaleY: L.soleThick * 0.42 });
        }

        const outsole = makeMesh(`heel_${tag}_outsole`, makeLoftSurface(solePath, soleStations, {
            tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }), matOutsole);
        const insole = makeMesh(`heel_${tag}_insole`, makeLoftSurface(insolePath, insoleStations, {
            tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }), matInsole);
        shoeGrp.add(outsole, insole);

        const heelPad = makeMesh(`heel_${tag}_footbed_pad`, makeRoundedBox(0.118 * S, 0.016 * S, 0.165 * S, 0.007 * S, 2, 2.5), matInsole);
        heelPad.position.set(0, L.heelH + L.soleThick * 1.05, -0.215 * S);
        shoeGrp.add(heelPad);
        mountSurfaceDecal(`heel_${tag}_insole_crest`, heelPad, matInsoleCrest, [0.082 * S, 0.042 * S], {
            face: '+y', surfaceOffset: 0.0045 * S, parent: shoeGrp
        });

        const stilettoZ = -0.242 * S;
        const stilettoGeo = makeLatheProfile([
            [0, 0.020 * S],
            [L.rStilettoBot, 0.022 * S],
            [L.rStilettoBot * 1.08, L.heelH * 0.28],
            [L.rStilettoBot * 1.38, L.heelH * 0.62],
            [L.rStilettoTop * 0.66, L.heelH * 0.84],
            [L.rStilettoTop, L.heelH + 0.012 * S],
            [0, L.heelH + 0.016 * S]
        ], 14);
        const stiletto = makeMesh(`heel_${tag}_stiletto`, stilettoGeo, matUpper);
        stiletto.position.set(0, 0, stilettoZ);

        const tipGeo = makeLatheProfile([
            [0, 0], [L.rStilettoBot * 1.12, 0], [L.rStilettoBot * 1.12, 0.026 * S], [0, 0.026 * S]
        ], 12);
        const heelTip = makeMesh(`heel_${tag}_tip`, tipGeo, matTip);
        heelTip.position.set(0, 0, stilettoZ);

        const collarGeo = makeLatheProfile([
            [0, L.heelH * 0.72], [L.rStilettoTop * 0.56, L.heelH * 0.72],
            [L.rStilettoTop * 0.74, L.heelH * 0.86], [0, L.heelH * 0.86]
        ], 14);
        const heelCollar = makeMesh(`heel_${tag}_collar`, collarGeo, matMetal);
        heelCollar.position.set(0, 0, stilettoZ);
        shoeGrp.add(stiletto, heelTip, heelCollar);

        const vampPath = [];
        const vampStations = [];
        const vampSteps = 8;
        for (let i = 0; i <= vampSteps; i++) {
            const tv = i / vampSteps;
            const u = 0.58 + tv * 0.42;
            const z = (-0.30 + u * L.shoeL / S) * S;
            const y = evalSoleY(u) + L.soleThick * 0.35;
            const hw = evalFootHalfW(u) * 1.03;
            const crownH = (tv < 0.35 ? (0.092 + tv * 0.05) : (0.110 * Math.pow(1 - (tv - 0.35) / 0.65, 0.78))) * S;
            vampPath.push([0, y, z]);
            vampStations.push({ t: tv, profile: vampProfile, scaleX: hw, scaleY: Math.max(0.018 * S, crownH) });
        }
        const vamp = makeMesh(`heel_${tag}_vamp`, makeLoftSurface(vampPath, vampStations, {
            tubularSeg: 14, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
        }), matUpper);
        shoeGrp.add(vamp);

        const throatZ = (-0.30 + 0.58 * L.shoeL / S) * S;
        const throatY = evalSoleY(0.58) + L.soleThick * 0.35;
        const throatW = evalFootHalfW(0.58) * 1.02;
        const throatPts = [
            [-throatW, throatY, throatZ - 0.018 * S],
            [-throatW * 0.85, throatY + 0.068 * S, throatZ + 0.008 * S],
            [0, throatY + 0.094 * S, throatZ + 0.022 * S],
            [throatW * 0.85, throatY + 0.068 * S, throatZ + 0.008 * S],
            [throatW, throatY, throatZ - 0.018 * S]
        ];
        const vampTrim = makeMesh(`heel_${tag}_vamp_trim`, makeTaperedTube(throatPts, 0.009 * S, 12, 8), matMetal);
        shoeGrp.add(vampTrim);

        const ornamentZ = (-0.30 + 0.73 * L.shoeL / S) * S;
        const ornamentY = evalSoleY(0.73) + L.soleThick * 0.35 + 0.106 * S;
        const claspBezel = makeMesh(`heel_${tag}_vamp_clasp`, makeRoundedBox(0.088 * S, 0.022 * S, 0.044 * S, 0.006 * S, 2, 2.6), matMetal);
        claspBezel.position.set(0, ornamentY, ornamentZ);
        claspBezel.rotation.x = 0.24;
        const vampGem = makeMesh(`heel_${tag}_vamp_gem`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGem);
        vampGem.position.set(0, ornamentY + 0.012 * S, ornamentZ + 0.004 * S);
        vampGem.scale.set(1.25, 0.55, 0.95);
        vampGem.rotation.x = 0.24;
        shoeGrp.add(claspBezel, vampGem);

        const counterPath = [
            [0, L.heelH - 0.008 * S, -0.212 * S],
            [0, L.heelH + L.counterH * 0.38, -0.228 * S],
            [0, L.heelH + L.counterH * 0.74, -0.224 * S],
            [0, L.heelH + L.counterH, -0.208 * S]
        ];
        const counterStations = [
            { t: 0.0, profile: uCupProfile, scaleX: 0.085 * S, scaleY: 0.095 * S },
            { t: 0.38, profile: uCupProfile, scaleX: 0.088 * S, scaleY: 0.098 * S },
            { t: 0.74, profile: uCupProfile, scaleX: 0.082 * S, scaleY: 0.090 * S },
            { t: 1.0, profile: uCupProfile, scaleX: 0.074 * S, scaleY: 0.082 * S }
        ];
        const counter = makeMesh(`heel_${tag}_counter`, makeLoftSurface(counterPath, counterStations, {
            tubularSeg: 10, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        }), matUpper);
        shoeGrp.add(counter);

        const seamPts = [
            [0, L.heelH + 0.006 * S, -0.305 * S],
            [0, L.heelH + L.counterH * 0.50, -0.324 * S],
            [0, L.heelH + L.counterH - 0.006 * S, -0.290 * S]
        ];
        const rearSeam = makeMesh(`heel_${tag}_rear_seam`, makeTaperedTube(seamPts, 0.008 * S, 8, 8), matMetal);
        const rearStud = makeMesh(`heel_${tag}_rear_stud`, new THREE.SphereGeometry(0.012 * S, 8, 6), matMetal);
        rearStud.position.set(0, L.heelH + L.counterH - 0.012 * S, -0.292 * S);
        shoeGrp.add(rearSeam, rearStud);

        if (hasAnkleStrap) {
            const strapY = L.heelH + L.counterH + 0.036 * S;
            const strapZ = -0.192 * S;
            const strapPts = [];
            const strapSeg = 16;
            for (let i = 0; i < strapSeg; i++) {
                const a = (i / strapSeg) * Math.PI * 2;
                strapPts.push([Math.cos(a) * 0.078 * S, strapY, strapZ + Math.sin(a) * 0.086 * S]);
            }
            const ankleStrap = makeMesh(`heel_${tag}_ankle_strap`, makeTaperedTube(strapPts, 0.008 * S, 20, 8, {
                profile: 'strap', aspect: 2.3, closed: true, widthHint: [0, 1, 0]
            }), matUpper);
            const keeper = makeMesh(`heel_${tag}_strap_keeper`, makeRoundedBox(0.026 * S, 0.068 * S, 0.022 * S, 0.006 * S, 2, 2.5), matUpper);
            keeper.position.set(0, L.heelH + L.counterH + 0.014 * S, -0.278 * S);

            const buckleX = sideSign * 0.080 * S;
            const buckle = makeMesh(`heel_${tag}_buckle`, makeBeveledExtrude(bucklePts, 0.010 * S, 0.0025 * S, {
                axis: 'x', bevelSegments: 2, holes: [buckleHole]
            }), matMetal);
            buckle.position.set(buckleX, strapY, strapZ + 0.008 * S);

            const prong = makeMesh(`heel_${tag}_buckle_prong`, makeRoundedBox(0.008 * S, 0.007 * S, 0.032 * S, 0.002 * S, 2, 2.4), matMetal);
            prong.position.set(buckleX + sideSign * 0.003 * S, strapY, strapZ + 0.008 * S);

            const charm = makeMesh(`heel_${tag}_buckle_charm`, bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0))), matGem);
            charm.position.set(buckleX + sideSign * 0.008 * S, strapY - 0.034 * S, strapZ + 0.008 * S);
            shoeGrp.add(ankleStrap, keeper, buckle, prong, charm);
        }
    };

    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.08 * S, 3, roleProfile.smoothness), matStone));
        plinth.position.set(0, L.plinthH * 0.5 + 0.020 * S, 0);
        animGroup.add(plinth);

        const footGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.009 * S, 2, 2.5);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.36), 0.013 * S, sz * (L.plinthD * 0.34));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const trimBand = makeMesh('plinth_gold_trim', makeRoundedBox(L.plinthW * 0.94, 0.024 * S, L.plinthD * 0.94, 0.07 * S, 2, 2.5), matMetal);
        trimBand.position.set(0, L.plinthH + 0.018 * S, 0);
        const velvetPad = markNamedPart(makeMesh('plinth_velvet_pad', makeRoundedBox(L.plinthW * 0.86, L.padH, L.plinthD * 0.84, 0.055 * S, 3, 2.4), matVelvet));
        velvetPad.position.set(0, L.plinthH + L.padH * 0.5 + 0.016 * S, 0);
        const ledStrip = makeMesh('plinth_led_strip', makeRoundedBox(L.plinthW * 0.96, 0.014 * S, L.plinthD * 0.96, 0.07 * S, 2, 2.5), matGlow, false);
        ledStrip.position.set(0, 0.032 * S, 0);
        animGroup.add(trimBand, velvetPad, ledStrip);

        const plaqueHousing = markNamedPart(makeMesh('boutique_plaque_bezel', makeRoundedBox(0.36 * S, 0.094 * S, 0.040 * S, 0.012 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_boutique_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#151218';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.metal;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(12, 12, w - 24, h - 24);
            ctx2d.fillStyle = '#FFF5E4';
            ctx2d.font = 'bold 46px serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText('MAISON POLY3D', w * 0.5, h * 0.38, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = '600 28px sans-serif';
            ctx2d.fillText('STILETTO NO. 09 · ATELIER', w * 0.5, h * 0.70, w - 56);
        }, { width: 512, height: 160, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('boutique_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
        });

        const rearPlate = makeMesh('plinth_rear_badge', makeRoundedBox(0.22 * S, 0.062 * S, 0.022 * S, 0.008 * S, 2, 2.5), matMetal);
        mountOnBounds(rearPlate, plinth, '-z', 0.008 * S, [0, 0, 0], animGroup);

        const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.plinthH * 0.60 + 0.020 * S, 0], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.011 * S, 8, 32);
        const orbitRing = makeMesh('showcase_orbit_halo', ringGeo, matMetal);
        orbitRing.rotation.set(Math.PI * 0.5 + 0.06, 0, 0.04);
        ringPivot.add(orbitRing);
        ringGeo.dispose();

        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, shoeBaseY + L.heelH + L.counterH + 0.18 * S, 0], {
            role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.8 }
        }));
        corePivot.add(makeMesh('showcase_boutique_crystal', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0))), matGlow, false));
    }

    buildSingleHeel('l', 1, [0.175 * S, 0.045 * S], 0.18);
    buildSingleHeel('r', -1, [-0.185 * S, -0.055 * S], -0.44);

    const labelY = shoeBaseY + L.heelH + L.counterH + (hasPedestal ? 0.30 * S : 0.18 * S);
    addSocket('label_anchor', animGroup, [0, labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_high_heels_showcase', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}