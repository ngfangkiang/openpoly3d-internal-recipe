// Asset: giant_rhinoceros_beetle | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Blueprint: Armored Giant Rhinoceros Beetle (6-leg hexapod rig, hinged elytra + veined hindwings, forked cephalic horn)
// Knobs: colorway, accentColor, hornScale, elytraSpread, armorTier (0-2), nightMode, scale

export const meta = {
    id: 'giant_rhinoceros_beetle',
    name: 'Giant Rhinoceros Beetle',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'openable_wings'],
    sceneTags: ['insect', 'beetle', 'rhinoceros_beetle', 'arthropod', 'giant', 'creature', 'chitin'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_kabuto', options: ['obsidian_kabuto', 'emerald_scarab', 'crimson_atlas'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.72, max: 1.38, step: 0.06 },
        elytraSpread: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 1, min: 0, max: 2, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Kabuto',
            values: { colorway: 'obsidian_kabuto', accentColor: '', hornScale: 1.0, elytraSpread: 0.0, armorTier: 1, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Juvenile',
            values: { colorway: 'obsidian_kabuto', accentColor: '', hornScale: 0.72, elytraSpread: 0.0, armorTier: 0, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'War-Saddled Atlas',
            values: { colorway: 'crimson_atlas', accentColor: '', hornScale: 1.36, elytraSpread: 0.15, armorTier: 2, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Bioluminescent Scarab',
            values: { colorway: 'emerald_scarab', accentColor: '#00E5FF', hornScale: 1.08, elytraSpread: 0.0, armorTier: 1, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wings Unfurled',
            values: { colorway: 'emerald_scarab', accentColor: '#FF9E2C', hornScale: 1.18, elytraSpread: 0.85, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['giant_stag_beetle', 'mossy_forest_stump', 'giant_glowing_mushroom', 'bamboo_insect_cage'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, lodSeg, strictLayout, rand,
        makeMat, makeMesh, makeGroup, makeOffsetGroup, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeConformedSaddlePad, buildSaddleBedroll, buildMechanicalLeg,
        makeRoundedBox, makeBeveledExtrude, makeLoftSurface, makeTaperedTube,
        makeCurvedPatch, makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_kabuto', 'emerald_scarab', 'crimson_atlas'], 'obsidian_kabuto');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hornScale = clamp(options.hornScale, 0.72, 1.38, 1.0);
    const elytraSpread = clamp(options.elytraSpread, 0.0, 1.0, 0.0);
    const armorTier = clampInt(options.armorTier, 0, 2, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, hornScale, elytraSpread, armorTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_kabuto: {
            carapace: '#2D2120',
            chitinDark: '#1E1818',
            ventral: '#5C4030',
            horn: '#241918',
            wing: '#D99B4E',
            leather: '#5A3A22',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        emerald_scarab: {
            carapace: '#1E5B45',
            chitinDark: '#16342A',
            ventral: '#4A6E56',
            horn: '#1A3E32',
            wing: '#C8B464',
            leather: '#4E3524',
            brass: '#D8B154',
            glow: '#00E5FF'
        },
        crimson_atlas: {
            carapace: '#6B2420',
            chitinDark: '#301718',
            ventral: '#8A523B',
            horn: '#3D1917',
            wing: '#E0A85C',
            leather: '#4A2E1E',
            brass: '#CC9A48',
            glow: '#FF6B35'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_kabuto;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: 1.48 * S,
        halfL: 0.74 * S,
        chestRx: 0.36 * S,
        chestRy: 0.26 * S,
        hipY: 0.44 * S,
        elytraHingeZ: 0.14 * S,
        pronotumFrontZ: 0.66 * S,
        headZ: 0.62 * S,
        headLen: 0.32 * S,
        headW: 0.28 * S,
        headH: 0.21 * S,
        hornLen: 0.56 * hornScale * S,
        thoraxHornLen: 0.26 * hornScale * S,
        saddleZ: 0.26 * S,
        legFrontZ: 0.44 * S,
        legMidZ: 0.06 * S,
        legRearZ: -0.32 * S,
        footPadY: 0.028 * S
    });

    const matCarapace = makeMat('mat_beetle_carapace', 'primary_surface', {
        color: pal.carapace,
        roughness: 0.24,
        metalness: 0.14,
        clearcoat: 0.72,
        clearcoatRoughness: 0.16,
        hdrClearcoat: 0.90,
        microKind: 'scales',
        aoMode: 'warm'
    });
    const matChitinDark = makeMat('mat_beetle_chitin_dark', 'secondary_trim', {
        color: pal.chitinDark,
        roughness: 0.42,
        metalness: 0.08,
        microKind: 'hide_wrinkle',
        aoMode: 'warm'
    });
    const matVentral = makeMat('mat_beetle_ventral', 'organic_skin', {
        color: pal.ventral,
        roughness: 0.58,
        metalness: 0.03,
        aoMode: 'warm'
    });
    const matHorn = makeMat('mat_beetle_horn', 'stone_mineral', {
        color: pal.horn,
        roughness: 0.32,
        metalness: 0.12,
        clearcoat: 0.48,
        clearcoatRoughness: 0.22,
        microKind: 'horn_bone'
    });
    const matWing = makeMat('mat_beetle_wing', 'glass_clear', {
        color: pal.wing,
        roughness: 0.18,
        metalness: 0.04,
        transparent: true,
        opacity: 0.56,
        depthWrite: false,
        side: THREE.DoubleSide
    });
    const matEye = makeMat('mat_beetle_eye', 'glass_clear', {
        color: '#181418',
        roughness: 0.08,
        metalness: 0.20,
        clearcoat: 0.95,
        clearcoatRoughness: 0.06
    });
    const matLeather = makeMat('mat_beetle_leather', 'cloth_accent', {
        color: pal.leather,
        roughness: 0.76,
        metalness: 0.03,
        microKind: 'leather'
    });
    const matBrass = makeMat('mat_beetle_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.28,
        metalness: 0.56,
        hdrMetalness: 0.90
    });
    const matGlow = makeMat('mat_beetle_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.12,
        metalness: 0.10,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_beetle_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.42;
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.68);
        ctx.lineTo(cx + r * 0.42, cy);
        ctx.lineTo(cx, cy + r * 0.68);
        ctx.lineTo(cx - r * 0.42, cy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.025;
        ctx.stroke();
    }, { size: 256, clipCircle: true, roughness: 0.35, metalness: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 0.75 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_kabuto;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_beetle_carapace) matByName.mat_beetle_carapace.color.set(p.carapace);
        if (matByName.mat_beetle_chitin_dark) matByName.mat_beetle_chitin_dark.color.set(p.chitinDark);
        if (matByName.mat_beetle_ventral) matByName.mat_beetle_ventral.color.set(p.ventral);
        if (matByName.mat_beetle_horn) matByName.mat_beetle_horn.color.set(p.horn);
        if (matByName.mat_beetle_wing) matByName.mat_beetle_wing.color.set(p.wing);
        if (matByName.mat_beetle_leather) matByName.mat_beetle_leather.color.set(p.leather);
        if (matByName.mat_beetle_brass) matByName.mat_beetle_brass.color.set(p.brass);
        if (matByName.mat_beetle_glow) {
            matByName.mat_beetle_glow.color.set(g);
            setDayEmissive(matByName.mat_beetle_glow, g, 0.18);
            setNightEmissive(matByName.mat_beetle_glow, g, 1.35);
        }
        if (matByName.mat_beetle_crest_decal) {
            setNightEmissive(matByName.mat_beetle_crest_decal, g, 0.75);
        }
    });

    const bodyPivot = markNamedPart(mountPivotAtLocal('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 1.05, 0.90, 0.042 * S, {
        dorsalRidge: 0.05,
        sternalKeel: 0.04,
        bellyFlat: 0.24
    });
    const sFront = torsoSpec.evalAtZ(L.legFrontZ);
    const sMid = torsoSpec.evalAtZ(L.legMidZ);
    const sRear = torsoSpec.evalAtZ(L.legRearZ);
    const sHinge = torsoSpec.evalAtZ(L.elytraHingeZ);

    const abdomenMesh = markNamedPart(makeMesh('beetle_abdomen', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(18, 12), radialSeg: lodSeg(16, 12) }), matChitinDark));
    bodyPivot.add(abdomenMesh);

    // Ventral countershaded sternite armor plates (6 overlapping segments)
    for (let i = 0; i < 6; i++) {
        const zSeg = -0.54 * S + i * 0.175 * S;
        const sl = torsoSpec.evalAtZ(zSeg);
        const plateGeo = makeCurvedPatch(sl.rx * 1.52, 0.155 * S, 0.018 * S, 1.0 / (sl.rx * 1.25), 0.15, { segX: 6, segY: 3, oval: 0.22 });
        const plate = makeMesh(`ventral_sternite_${i + 1}`, plateGeo, matVentral);
        plate.position.set(0, sl.botY + 0.014 * S, zSeg);
        plate.rotation.x = Math.PI * 0.5;
        bodyPivot.add(plate);
    }

    // Posterior pygidium tail-plate & dorsal abdominal tergites (visible when elytra spread)
    const pygidiumGeo = makeSmoothBlob(0.16 * S, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), scaleX: 1.25, scaleY: 0.78, scaleZ: 0.85, amp: 0.03 });
    const pygidium = markNamedPart(makeMesh('beetle_pygidium', pygidiumGeo, matCarapace));
    pygidium.position.set(0, sRear.cy - 0.02 * S, -L.halfL + 0.05 * S);
    bodyPivot.add(pygidium);

    for (let i = 0; i < 4; i++) {
        const zTerg = -0.52 * S + i * 0.16 * S;
        const sl = torsoSpec.evalAtZ(zTerg);
        const tergGeo = makeCurvedPatch(sl.rx * 1.44, 0.13 * S, 0.014 * S, 1.0 / (sl.rx * 1.15), 0.12, { segX: 6, segY: 3, oval: 0.18 });
        const terg = makeMesh(`dorsal_tergite_${i + 1}`, tergGeo, matVentral);
        terg.position.set(0, sl.topY - 0.025 * S, zTerg);
        terg.rotation.x = -Math.PI * 0.5;
        bodyPivot.add(terg);
    }

    // Lateral bioluminescent spiracle ports along pleural seam (3 per side)
    const rPort = 0.022 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let i = 0; i < 3; i++) {
            const zPort = -0.36 * S + i * 0.20 * S;
            const sl = torsoSpec.evalAtZ(zPort);
            const rimGeo = makeRoundedBox(0.026 * S, rPort * 2.1, rPort * 2.6, 0.008 * S, 1, 2.4);
            const rim = makeMesh(`spiracle_rim_${side}${i + 1}`, rimGeo, matBrass);
            rim.position.set(sgn * (sl.rx - 0.006 * S), sl.cy - 0.03 * S, zPort);
            bodyPivot.add(rim);

            const portGeo = makeSmoothBlob(rPort * 0.72, { wSeg: 8, hSeg: 6, scaleX: 0.65, scaleY: 0.85, scaleZ: 1.15 });
            const port = makeMesh(`spiracle_glow_${side}${i + 1}`, portGeo, matGlow);
            port.position.set(sgn * (sl.rx + 0.005 * S), sl.cy - 0.03 * S, zPort);
            bodyPivot.add(port);
        }
    }

    // Pronotum (massive domed armored thoracic shield)
    const pronotumPath = [
        [0, sHinge.cy + 0.03 * S, L.elytraHingeZ - 0.03 * S],
        [0, sFront.cy + 0.08 * S, L.elytraHingeZ + 0.18 * S],
        [0, sFront.cy + 0.05 * S, L.elytraHingeZ + 0.36 * S],
        [0, sFront.cy - 0.01 * S, L.pronotumFrontZ]
    ];
    const pronotumGeo = makeLoftSurface(pronotumPath, [
        { t: 0.0, profile: 'd_trim', scaleX: 0.29 * S, scaleY: 0.42 * S },
        { t: 0.36, profile: 'd_trim', scaleX: 0.34 * S, scaleY: 0.45 * S },
        { t: 0.74, profile: 'd_trim', scaleX: 0.28 * S, scaleY: 0.38 * S },
        { t: 1.0, profile: 'd_trim', scaleX: 0.16 * S, scaleY: 0.24 * S }
    ], { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(16, 12), normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
    const pronotumMesh = markNamedPart(makeMesh('beetle_pronotum', pronotumGeo, matCarapace));
    bodyPivot.add(pronotumMesh);

    // Rolled pronotum lateral flange trim
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const flangePts = [
            [sgn * 0.39 * S, sHinge.cy + 0.01 * S, L.elytraHingeZ + 0.02 * S],
            [sgn * 0.43 * S, sFront.cy + 0.02 * S, L.elytraHingeZ + 0.22 * S],
            [sgn * 0.33 * S, sFront.cy - 0.01 * S, L.pronotumFrontZ - 0.08 * S]
        ];
        const flangeGeo = makeTaperedTube(flangePts, [0.024 * S, 0.030 * S, 0.018 * S], lodSeg(10, 8), 8, { profile: 'd_trim' });
        bodyPivot.add(makeMesh(`pronotum_flange_${side}`, flangeGeo, matChitinDark));
    }

    // Thoracic Pronotum Horn (curves forward over head from upper pronotum dome)
    const tHornPts = [
        [0, sFront.cy + 0.25 * S, L.elytraHingeZ + 0.24 * S],
        [0, sFront.cy + 0.33 * S, L.elytraHingeZ + 0.38 * S + L.thoraxHornLen * 0.32],
        [0, sFront.cy + 0.30 * S, L.elytraHingeZ + 0.46 * S + L.thoraxHornLen * 0.72],
        [0, sFront.cy + 0.24 * S, L.elytraHingeZ + 0.48 * S + L.thoraxHornLen]
    ];
    const tHornGeo = makeTaperedTube(tHornPts, [0.068 * S, 0.048 * S, 0.032 * S, 0.014 * S], lodSeg(12, 8), 10, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(markNamedPart(makeMesh('pronotum_horn', tHornGeo, matHorn)));

    // Scutellum (central triangular shield plate between pronotum & elytra)
    const scutPts = [
        [0, -0.10 * S],
        [0.095 * S, 0.075 * S],
        [-0.095 * S, 0.075 * S]
    ];
    const scutGeo = makeBeveledExtrude(scutPts, 0.032 * S, 0.010 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 });
    const scutellum = markNamedPart(makeMesh('beetle_scutellum', scutGeo, matChitinDark));
    scutellum.position.set(0, sHinge.topY + 0.016 * S, L.elytraHingeZ - 0.05 * S);
    bodyPivot.add(scutellum);

    // Hinged Left & Right Elytra (armored wing-cases) + Translucent Veined Hindwings
    const spreadY = elytraSpread * 0.62;
    const spreadX = -elytraSpread * 0.44;
    const spreadZ = elytraSpread * 0.30;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elytraPivot = markNamedPart(mountPivotAtLocal(`elytra_${side}_pivot`, bodyPivot, [sgn * 0.08 * S, sHinge.topY + 0.005 * S, L.elytraHingeZ - 0.04 * S], {
            role: 'wing_case',
            order: 'YXZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-40, 5], y: sgn > 0 ? [0, 48] : [-48, 0], z: sgn > 0 ? [0, 26] : [-26, 0] }
        }));
        const elytraOffset = makeOffsetGroup(elytraPivot, `elytra_${side}_offset`, {
            rot: [spreadX, sgn * spreadY, sgn * spreadZ],
            pos: [0, 0, 0]
        });

        // Sculpted vaulted half-carapace elytron shell
        const eLen = 0.88 * S;
        const ePath = [
            [sgn * 0.05 * S, 0.01 * S, 0.02 * S],
            [sgn * 0.14 * S, 0.025 * S, -eLen * 0.32],
            [sgn * 0.13 * S, -0.025 * S, -eLen * 0.72],
            [sgn * 0.04 * S, -0.14 * S, -eLen]
        ];
        const eGeo = makeLoftSurface(ePath, [
            { t: 0.0, profile: 'd_trim', scaleX: 0.11 * S, scaleY: 0.18 * S },
            { t: 0.35, profile: 'd_trim', scaleX: 0.17 * S, scaleY: 0.25 * S },
            { t: 0.72, profile: 'd_trim', scaleX: 0.15 * S, scaleY: 0.22 * S },
            { t: 1.0, profile: 'd_trim', scaleX: 0.06 * S, scaleY: 0.09 * S }
        ], { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(12, 8), normalHint: [0, 1, 0], binormalHint: [1, 0, 0], smoothCapNormals: true });
        const elytronMesh = markNamedPart(makeMesh(`elytron_shell_${side}`, eGeo, matCarapace));
        elytraOffset.add(elytronMesh);

        // Longitudinal fluted striation ridges along each elytron
        for (let rIdx = 0; rIdx < 2; rIdx++) {
            const lat = (0.11 + rIdx * 0.09) * S;
            const ribPts = [
                [sgn * (lat * 0.75), 0.08 * S, -0.06 * S],
                [sgn * (lat + 0.05 * S), 0.13 * S - rIdx * 0.025 * S, -eLen * 0.42],
                [sgn * (lat + 0.02 * S), 0.04 * S - rIdx * 0.02 * S, -eLen * 0.82]
            ];
            const ribGeo = makeTaperedTube(ribPts, [0.012 * S, 0.015 * S, 0.008 * S], lodSeg(10, 6), 6);
            elytraOffset.add(makeMesh(`elytron_rib_${side}${rIdx + 1}`, ribGeo, matChitinDark));
        }

        // Hero Asymmetry: golden amber-resin battle scar & notch nodule on LEFT elytron only
        if (side === 'l' && armorTier >= 1) {
            const scarGeo = makeSmoothBlob(0.048 * S, { wSeg: 8, hSeg: 6, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.85, amp: 0.12, seed: 17 });
            const scar = makeMesh('elytron_amber_scar_l', scarGeo, matGlow);
            scar.position.set(0.22 * S, 0.095 * S, -eLen * 0.46);
            scar.rotation.set(0.12, 0.28, -0.22);
            elytraOffset.add(scar);
        }

        // Membranous Hindwing (folded under elytra at rest, fans out when elytraSpread > 0)
        const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${side}_pivot`, bodyPivot, [sgn * 0.10 * S, sHinge.topY - 0.03 * S, L.elytraHingeZ - 0.06 * S], {
            role: 'hindwing_flap',
            order: 'YXZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: sgn > 0 ? [0, 82] : [-82, 0], z: sgn > 0 ? [-15, 45] : [-45, 15] }
        }));
        const wingUnfurlY = sgn * (0.08 + elytraSpread * 1.18);
        const wingUnfurlZ = sgn * (elytraSpread * 0.22);
        const wingOffset = makeOffsetGroup(wingPivot, `wing_${side}_offset`, {
            rot: [-0.08 - elytraSpread * 0.12, wingUnfurlY, wingUnfurlZ],
            pos: [0, 0, 0]
        });

        const wScale = 0.52 + elytraSpread * 0.62;
        const wingOutline = [
            [0, 0],
            [sgn * 0.08 * S, -0.05 * S],
            [sgn * 0.22 * S * wScale, -0.42 * S * wScale],
            [sgn * 0.18 * S * wScale, -0.78 * S * wScale],
            [sgn * 0.04 * S * wScale, -0.84 * S * wScale],
            [sgn * 0.01 * S, -0.36 * S * wScale]
        ];
        const wingGeo = makeBeveledExtrude(wingOutline, 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 1 });
        const wingMesh = makeMesh(`hindwing_membrane_${side}`, wingGeo, matWing, false);
        wingMesh.receiveShadow = false;
        wingOffset.add(wingMesh);

        // Leading costal spar vein
        const veinPts = [
            [0, 0.004 * S, 0],
            [sgn * 0.14 * S * wScale, 0.008 * S, -0.34 * S * wScale],
            [sgn * 0.17 * S * wScale, 0.004 * S, -0.74 * S * wScale]
        ];
        wingOffset.add(makeMesh(`hindwing_vein_${side}`, makeTaperedTube(veinPts, [0.012 * S, 0.009 * S, 0.005 * S], 8, 6), matBrass, false));
    }

    // Armor Tier 1+: Pronotum dorsal crest studs & crest decal
    if (armorTier >= 1) {
        const crestPlateGeo = makeRoundedBox(0.14 * S, 0.028 * S, 0.14 * S, 0.012 * S, 1, 2.4);
        const crestPlate = makeMesh('pronotum_crest_medallion', crestPlateGeo, matBrass);
        crestPlate.position.set(0, sFront.cy + 0.305 * S, L.elytraHingeZ + 0.14 * S);
        crestPlate.rotation.x = 0.14;
        bodyPivot.add(crestPlate);
        mountSurfaceDecal('pronotum_crest_emblem', crestPlate, matCrestDecal, [0.105 * S, 0.105 * S], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const studGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.25 });
            const stud = makeMesh(`pronotum_boss_${side}`, studGeo, matBrass);
            stud.position.set(sgn * 0.24 * S, sFront.cy + 0.18 * S, L.elytraHingeZ + 0.22 * S);
            bodyPivot.add(stud);
        }
    }

    // Armor Tier 2: Conformed war-beetle saddle pad, flank bedroll satchel, & glowing spirit lantern
    if (armorTier >= 2) {
        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.18 * S, {
            thickness: 0.024 * S,
            clearance: 0.045 * S,
            spanAngleDeg: 68
        });
        bodyPivot.add(markNamedPart(makeMesh('beetle_war_saddle', saddleGeo, matLeather)));

        // Saddle pommel & cantle arches (preserving clear center rider_seat)
        for (const [tag, zOff] of [['pommel', 0.16 * S], ['cantle', -0.16 * S]]) {
            const archPts = [
                [-0.16 * S, sFront.topY + 0.05 * S, L.saddleZ + zOff],
                [0, sFront.topY + 0.11 * S, L.saddleZ + zOff],
                [0.16 * S, sFront.topY + 0.05 * S, L.saddleZ + zOff]
            ];
            bodyPivot.add(makeMesh(`saddle_${tag}_arch`, makeTaperedTube(archPts, [0.020 * S, 0.026 * S, 0.020 * S], 8, 8), matBrass));
        }

        buildSaddleBedroll('beetle_flank_satchel_r', torsoSpec, { cloth: matLeather, strap: matChitinDark, buckle: matBrass }, {
            scale: S,
            zCenter: L.saddleZ - 0.24 * S,
            placement: 'flank_longitudinal',
            side: 'r',
            radius: 0.055 * S,
            length: 0.30 * S,
            parent: bodyPivot
        });
    }

    // Articulated Head Capsule, Giant Forked Cephalic Horn, Compound Eyes, Mandibles & Lamellate Antennae
    const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', bodyPivot, [0, sFront.cy - 0.05 * S, L.headZ], {
        role: 'head_look',
        order: 'YXZ',
        axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 26], y: [-32, 32], z: [-16, 16] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.headW * 0.64,
        snoutH: L.headH * 0.56,
        snoutDrop: 0.015 * S
    };
    const headMesh = markNamedPart(makeMesh('beetle_head', makeCreatureHeadLoft(headSpec), matChitinDark));
    headPivot.add(headMesh);

    // Armored clypeus brow shield on upper head
    const browGeo = makeCurvedPatch(L.headW * 0.86, L.headLen * 0.58, 0.018 * S, 3.2 / S, 1.4 / S, { segX: 6, segY: 4, oval: 0.35 });
    const browShield = makeMesh('head_clypeus_shield', browGeo, matCarapace);
    browShield.position.set(0, L.headH * 0.44, L.headLen * 0.32);
    browShield.rotation.x = -Math.PI * 0.44;
    headPivot.add(browShield);

    // THE HERO FEATURE: Giant Curved Forked Cephalic Horn (sweeping forward & up with Y-forked apex)
    const hornBasePt = evalCreatureHeadPoint(headSpec, 0.72, 0, -0.012 * S);
    const hL = L.hornLen;
    const mainHornPts = [
        [hornBasePt[0], hornBasePt[1] - 0.01 * S, hornBasePt[2] - 0.02 * S],
        [0, hornBasePt[1] + hL * 0.14, hornBasePt[2] + hL * 0.38],
        [0, hornBasePt[1] + hL * 0.44, hornBasePt[2] + hL * 0.68],
        [0, hornBasePt[1] + hL * 0.82, hornBasePt[2] + hL * 0.80]
    ];
    const rHornBase = 0.056 * S;
    const mainHornGeo = makeTaperedTube(mainHornPts, [rHornBase, rHornBase * 0.78, rHornBase * 0.58, rHornBase * 0.44], lodSeg(14, 10), 10, {
        profile: 'd_trim',
        normalHint: [0, 1, 0]
    });
    headPivot.add(markNamedPart(makeMesh('cephalic_horn_shaft', mainHornGeo, matHorn)));

    // Y-shaped forked apical prongs (signature Japanese Kabutomushi / Rhinoceros Beetle fork)
    const forkRoot = mainHornPts[3];
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const prongPts = [
            [forkRoot[0], forkRoot[1] - 0.012 * S, forkRoot[2] - 0.008 * S],
            [sgn * 0.075 * hornScale * S, forkRoot[1] + 0.085 * hornScale * S, forkRoot[2] + 0.045 * hornScale * S],
            [sgn * 0.125 * hornScale * S, forkRoot[1] + 0.175 * hornScale * S, forkRoot[2] + 0.020 * hornScale * S]
        ];
        const prongGeo = makeTaperedTube(prongPts, [rHornBase * 0.42, rHornBase * 0.30, 0.011 * S], lodSeg(10, 6), 8, { profile: 'd_trim' });
        headPivot.add(makeMesh(`cephalic_horn_fork_${side}`, prongGeo, matHorn));

        // Secondary mid-shaft lateral barb tine
        const barbPts = [
            [sgn * 0.01 * S, mainHornPts[2][1], mainHornPts[2][2]],
            [sgn * 0.068 * hornScale * S, mainHornPts[2][1] + 0.042 * S, mainHornPts[2][2] + 0.035 * S]
        ];
        headPivot.add(makeMesh(`cephalic_horn_barb_${side}`, makeTaperedTube(barbPts, [0.022 * S, 0.008 * S], 6, 6), matHorn));
    }

    // Horn-base bioluminescent gem & optional brass war-collar (armorTier >= 2)
    const hornGemGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.35 });
    const hornGem = makeMesh('cephalic_horn_gem', hornGemGeo, matGlow);
    hornGem.position.set(0, hornBasePt[1] + 0.048 * S, hornBasePt[2] + 0.025 * S);
    headPivot.add(hornGem);

    if (armorTier >= 2) {
        const collarPts = [];
        for (let k = 0; k <= 10; k++) {
            const ang = (k / 10) * Math.PI * 2;
            const rCol = rHornBase * 0.92;
            collarPts.push([
                Math.cos(ang) * rCol,
                mainHornPts[1][1] + Math.sin(ang) * rCol * 0.85,
                mainHornPts[1][2] - Math.sin(ang) * rCol * 0.45
            ]);
        }
        headPivot.add(makeMesh('horn_brass_collar', makeTaperedTube(collarPts, 0.014 * S, 12, 6, { closed: true }), matBrass));
    }

    // Glossy Compound Eyes + Supra-Orbital Brow Ridges + Lamellate Clubbed Antennae
    const rEye = 0.046 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const eyePt = evalCreatureHeadPoint(headSpec, 0.48, sgn * 64, -rEye * 0.22);
        const eyeGeo = makeSmoothBlob(rEye, { wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), scaleX: 0.78, scaleY: 0.92, scaleZ: 1.12 });
        const eyeMesh = makeMesh(`compound_eye_${side}`, eyeGeo, matEye);
        eyeMesh.position.set(...eyePt);
        eyeMesh.userData.aoOccluder = false;
        headPivot.add(eyeMesh);

        // Glowing eye-rim accent bead
        const glintGeo = makeSmoothBlob(rEye * 0.24, { wSeg: 6, hSeg: 6 });
        const glint = makeMesh(`eye_glint_${side}`, glintGeo, matGlow, false);
        glint.position.set(eyePt[0] + sgn * rEye * 0.56, eyePt[1] + rEye * 0.28, eyePt[2] + rEye * 0.46);
        headPivot.add(glint);

        // Supra-orbital chitin brow ridge
        const ridgePts = [
            [eyePt[0] - sgn * 0.01 * S, eyePt[1] + rEye * 0.85, eyePt[2] - rEye * 0.85],
            [eyePt[0] + sgn * rEye * 0.35, eyePt[1] + rEye * 0.96, eyePt[2]],
            [eyePt[0] + sgn * 0.01 * S, eyePt[1] + rEye * 0.72, eyePt[2] + rEye * 0.92]
        ];
        headPivot.add(makeMesh(`eye_brow_ridge_${side}`, makeTaperedTube(ridgePts, [0.014 * S, 0.018 * S, 0.012 * S], 8, 6), matCarapace));

        // Articulated Lamellate Antenna
        const antBase = evalCreatureHeadPoint(headSpec, 0.62, sgn * 48, -0.01 * S);
        const antPivot = markNamedPart(mountPivotAtLocal(`antenna_${side}_pivot`, headPivot, antBase, {
            role: 'antenna_twitch',
            order: 'YXZ',
            axes: ['x', 'y'],
            limitsDeg: { x: [-25, 25], y: [-35, 35] }
        }));
        const antPts = [
            [0, 0, 0],
            [sgn * 0.08 * S, -0.01 * S, 0.07 * S],
            [sgn * 0.14 * S, 0.02 * S, 0.14 * S]
        ];
        antPivot.add(makeMesh(`antenna_shaft_${side}`, makeTaperedTube(antPts, [0.011 * S, 0.008 * S, 0.007 * S], 8, 6), matChitinDark));
        // 3-lamella fan club at antenna tip
        const tipPt = antPts[2];
        for (let f = 0; f < 3; f++) {
            const fanGeo = makeRoundedBox(0.052 * S, 0.012 * S, 0.018 * S, 0.005 * S, 1, 2.4);
            const fan = makeMesh(`antenna_lamella_${side}${f + 1}`, fanGeo, matVentral);
            fan.position.set(tipPt[0] + sgn * 0.022 * S, tipPt[1] + (f - 1) * 0.014 * S, tipPt[2] + 0.012 * S);
            fan.rotation.y = sgn * (-0.35 + f * 0.14);
            antPivot.add(fan);
        }
    }

    // Articulated Pincer Mandibles (`jaw_pivot`)
    const jawPivot = markNamedPart(mountPivotAtLocal('jaw_pivot', headPivot, [0, -L.headH * 0.24, L.headLen * 0.56], {
        role: 'jaw_open',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [0, 28] }
    }));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const mandPts = [
            [sgn * 0.058 * S, 0, -0.02 * S],
            [sgn * 0.074 * S, -0.012 * S, 0.055 * S],
            [sgn * 0.028 * S, -0.018 * S, 0.105 * S]
        ];
        jawPivot.add(makeMesh(`mandible_${side}`, makeTaperedTube(mandPts, [0.020 * S, 0.015 * S, 0.007 * S], 8, 6, { profile: 'd_trim' }), matHorn));
    }

    // Six Articulated Exoskeleton Legs (`leg_l1..3_pivot`, `leg_r1..3_pivot`) via `buildMechanicalLeg`
    const legSpecs = [
        { idx: 1, zCoxa: L.legFrontZ, sl: sFront, yawBase: 34, kneeOut: 0.28 * S, kneeYOff: 0.14 * S, footOut: 0.44 * S, footZOff: 0.34 * S },
        { idx: 2, zCoxa: L.legMidZ, sl: sMid, yawBase: 4, kneeOut: 0.34 * S, kneeYOff: 0.16 * S, footOut: 0.50 * S, footZOff: -0.04 * S },
        { idx: 3, zCoxa: L.legRearZ, sl: sRear, yawBase: -34, kneeOut: 0.30 * S, kneeYOff: 0.15 * S, footOut: 0.46 * S, footZOff: -0.34 * S }
    ];

    const legLengths = [];
    const rFemur = 0.052 * S;
    const rTibia = 0.034 * S;

    for (const cfg of legSpecs) {
        const coxaY = cfg.sl.cy - cfg.sl.ry * 0.48;
        const footY = -L.hipY + L.footPadY;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const prefix = `leg_${side}${cfg.idx}`;
            const coxaX = sgn * (cfg.sl.rx * 0.68);
            const kneeX = sgn * (cfg.sl.rx * 0.72 + cfg.kneeOut);
            const footX = sgn * (cfg.sl.rx * 0.72 + cfg.footOut);
            const kneeZ = cfg.zCoxa + cfg.footZOff * 0.46;
            const footZ = cfg.zCoxa + cfg.footZOff;

            const leg = buildMechanicalLeg(prefix, bodyPivot, {
                coxaPos: [coxaX, coxaY, cfg.zCoxa],
                kneePos: [kneeX, coxaY + cfg.kneeYOff, kneeZ],
                footPos: [footX, footY, footZ],
                yawDeg: sgn * cfg.yawBase,
                includeFemurPivot: true,
                includeAnklePivot: true,
                coxaAxes: ['y', 'z'],
                coxaLimitsDeg: { y: [-28, 28], z: [-18, 18] },
                femurLimitsDeg: { z: [-32, 32] },
                kneeLimitsDeg: { z: [-45, 45] },
                ankleLimitsDeg: { x: [-20, 20], z: [-25, 25] }
            });
            legLengths.push(leg.legLength);

            // Coxa socket ball
            const coxaBallGeo = makeSmoothBlob(rFemur * 1.12, { wSeg: 8, hSeg: 6, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.1 });
            leg.coxaPivot.add(makeMesh(`${prefix}_coxa`, coxaBallGeo, matChitinDark));

            // Armored Femur segment
            const fEnd = leg.femurEndLocal;
            const fMid = [fEnd[0] * 0.5, fEnd[1] * 0.5 + 0.018 * S, fEnd[2] * 0.5];
            const femurGeo = makeTaperedTube([[0, 0, 0], fMid, fEnd], [rFemur * 0.92, rFemur * 1.14, rFemur * 0.76], lodSeg(8, 6), 8, { profile: 'd_trim' });
            leg.femurHost.add(makeMesh(`${prefix}_femur`, femurGeo, matCarapace));

            // Knee patella cap
            const patellaGeo = makeSmoothBlob(rFemur * 0.82, { wSeg: 8, hSeg: 6 });
            const patella = makeMesh(`${prefix}_patella`, patellaGeo, matChitinDark);
            patella.position.set(...fEnd);
            leg.femurHost.add(patella);

            // Spined Tibia segment
            const tEnd = leg.footEndLocal;
            const tMid = [tEnd[0] * 0.5, tEnd[1] * 0.5, tEnd[2] * 0.5];
            const tibiaGeo = makeTaperedTube([[0, 0, 0], tMid, tEnd], [rTibia * 1.12, rTibia * 0.92, rTibia * 0.62], lodSeg(8, 6), 8);
            leg.kneePivot.add(makeMesh(`${prefix}_tibia`, tibiaGeo, matChitinDark));

            // Iconic Rhinoceros Beetle tibial digging spurs (2 spines along outer tibia)
            for (let sp = 0; sp < 2; sp++) {
                const frac = 0.34 + sp * 0.30;
                const spRoot = [tEnd[0] * frac, tEnd[1] * frac, tEnd[2] * frac];
                const spTip = [spRoot[0] + sgn * 0.055 * S, spRoot[1] - 0.025 * S, spRoot[2] + (rand() - 0.5) * 0.012 * S];
                leg.kneePivot.add(makeMesh(`${prefix}_spur_${sp + 1}`, makeTaperedTube([spRoot, spTip], [0.014 * S, 0.004 * S], 6, 6), matHorn));
            }

            // Tarsus foot pad & dual gripping claws planted cleanly on y = 0
            if (leg.anklePivot) {
                const tarsusGeo = makeRoundedBox(0.048 * S, 0.032 * S, 0.068 * S, 0.012 * S, 1, 2.4);
                const tarsus = makeMesh(`${prefix}_tarsus`, tarsusGeo, matChitinDark);
                tarsus.position.set(0, -0.008 * S, 0);
                leg.anklePivot.add(tarsus);

                for (const cSide of [-1, 1]) {
                    const clawPts = [
                        [cSide * 0.014 * S, -0.006 * S, 0.015 * S],
                        [cSide * 0.028 * S, -0.016 * S, 0.048 * S],
                        [cSide * 0.018 * S, -0.026 * S, 0.072 * S]
                    ];
                    leg.anklePivot.add(makeMesh(`${prefix}_claw_${cSide > 0 ? 'a' : 'b'}`, makeTaperedTube(clawPts, [0.010 * S, 0.007 * S, 0.003 * S], 6, 6), matHorn));
                }
            }
        }
    }

    // Standard Creature Sockets
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 2 ? 0.072 * S : 0.052 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headPivot, [0, L.headH * 0.62, L.headLen * 0.16], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, -0.01 * S, 0.09 * S], [0, 0, 0], { accepts: ['vfx_breath'] });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.02 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.18 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    // Analytical Physics Colliders (2 clean envelopes)
    addAutoCollider(abdomenMesh, { name: 'col_beetle_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.03 * S });
    addAutoCollider(headMesh, { name: 'col_beetle_head', type: 'sphere', parentNode: headPivot, layer: 'creature', pad: 0.02 * S });

    const avgLegLen = legLengths.reduce((acc, v) => acc + v, 0) / Math.max(1, legLengths.length);
    const frontLegLen = legLengths[0] || avgLegLen;
    const rearLegLen = legLengths[legLengths.length - 1] || avgLegLen;

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(avgLegLen.toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.legFrontZ - L.legRearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            stridePhaseCount: 6
        }
    });
}