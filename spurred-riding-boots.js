// Asset: spurred_riding_boots | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted pair of Western spurred riding boots with articulated star rowels, hollowed calf shafts, harness hardware, and stitched decals.

export const meta = {
    id: 'spurred_riding_boots',
    name: 'Spurred Riding Boots',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 0.26,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['collectible_pickup', 'equippable_footwear'],
    sceneTags: ['boots', 'riding', 'spurs', 'western', 'cowboy', 'leather', 'loot', 'pickup', 'vinyl_chibi'],
    region: ['wild_west'],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'saddle_brown', options: ['saddle_brown', 'outlaw_black', 'marshal_oxblood'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 0.40, min: 0.32, max: 0.50, step: 0.03 },
        hasSpurs: { type: 'boolean', group: 'structure', default: true },
        hasToeTipsAndChains: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frontier Marshal Boots',
            values: { colorway: 'saddle_brown', accentColor: '', shaftHeight: 0.40, hasSpurs: true, hasToeTipsAndChains: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Roper Ankle Boots',
            values: { colorway: 'saddle_brown', accentColor: '', shaftHeight: 0.32, hasSpurs: false, hasToeTipsAndChains: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Tall Cavalry Spurs',
            values: { colorway: 'marshal_oxblood', accentColor: '', shaftHeight: 0.50, hasSpurs: true, hasToeTipsAndChains: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Ghost Rider Spurs',
            values: { colorway: 'outlaw_black', accentColor: '#00E5FF', shaftHeight: 0.43, hasSpurs: true, hasToeTipsAndChains: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Trailhand Work Boots',
            values: { colorway: 'outlaw_black', accentColor: '#FF9E2C', shaftHeight: 0.36, hasSpurs: true, hasToeTipsAndChains: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['frontier_leather_saddle', 'cowboy_stetson_hat', 'brass_revolver_holster', 'horseshoe_luck_charm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, mountPivotAtLocal, attachCenteredSpinMesh,
        makeMat, makeMesh, makeStrutBetween,
        makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeLoftSurface, makeTaperedTube,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['saddle_brown', 'outlaw_black', 'marshal_oxblood'], 'saddle_brown');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 0.32, 0.50, 0.40);
    const hasSpurs = options.hasSpurs !== undefined ? Boolean(options.hasSpurs) : true;
    const hasToeTipsAndChains = options.hasToeTipsAndChains !== undefined ? Boolean(options.hasToeTipsAndChains) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, hasSpurs, hasToeTipsAndChains, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        saddle_brown: {
            leather: '#8C4E27',
            trim: '#5A3219',
            sole: '#2E221B',
            lining: '#3D2618',
            metal: '#D4A24C',
            accent: '#FF9E2C'
        },
        outlaw_black: {
            leather: '#2C2F36',
            trim: '#1E2026',
            sole: '#18191D',
            lining: '#3A2326',
            metal: '#B8C4D0',
            accent: '#00E5FF'
        },
        marshal_oxblood: {
            leather: '#6E262B',
            trim: '#42161A',
            sole: '#261A18',
            lining: '#2E1A18',
            metal: '#E2B45A',
            accent: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.saddle_brown;
    const glowHex = resolveHex(accentColor, pal.accent);

    const L = strictLayout({
        S,
        shaftH: shaftHeight * S,
        pairHalfX: 0.098 * S,
        soleH: 0.018 * S,
        heelH: 0.050 * S,
        heelW: 0.080 * S,
        heelD: 0.076 * S,
        heelZ: -0.078 * S,
        foreW: 0.102 * S,
        foreD: 0.155 * S,
        foreZ: 0.058 * S,
        vampY: 0.056 * S,
        ankleY: 0.125 * S,
        rAnkleX: 0.054 * S,
        rAnkleZ: 0.064 * S,
        rCalfX: 0.068 * S,
        rCalfZ: 0.076 * S,
        rRowel: 0.028 * S,
        rRing: 0.017 * S,
        rConcho: 0.016 * S,
        rStud: 0.0055 * S,
        shankLen: 0.058 * S
    });

    const matLeather = makeMat('mat_boot_leather', 'primary_surface', {
        color: pal.leather,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'leather',
        weathering: roleProfile.weatheringPreset || 'subtle',
        aoMode: 'warm'
    });
    const matTrim = makeMat('mat_boot_trim', 'secondary_trim', {
        color: pal.trim,
        roughness: 0.64,
        metalness: 0.04,
        microKind: 'leather',
        weathering: 'subtle',
        aoMode: 'warm'
    });
    const matSole = makeMat('mat_boot_sole', 'wood_natural', {
        color: pal.sole,
        roughness: 0.88,
        metalness: 0.02,
        microKind: 'rubber',
        aoMode: 'warm'
    });
    const matLining = makeMat('mat_boot_lining', 'cloth_accent', {
        color: pal.lining,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold'
    });
    const matMetal = makeMat('mat_spur_metal', 'metal_hardware', {
        color: pal.metal,
        roughness: 0.25,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matGlow = makeMat('mat_spur_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.14,
        metalness: 0.22,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.45 : 0.08,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matShaftDecal = makeCanvasDecal('mat_boot_stitch_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E8C57B';
        ctx.lineWidth = Math.max(4, w * 0.018);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.bezierCurveTo(w * 0.20, h * 0.22, w * 0.18, h * 0.54, w * 0.5, h * 0.86);
        ctx.bezierCurveTo(w * 0.82, h * 0.54, w * 0.80, h * 0.22, w * 0.5, h * 0.14);
        ctx.stroke();

        ctx.strokeStyle = '#F7DF9E';
        ctx.lineWidth = Math.max(3, w * 0.011);
        ctx.setLineDash([w * 0.028, w * 0.020]);
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.21);
        ctx.bezierCurveTo(w * 0.28, h * 0.28, w * 0.26, h * 0.52, w * 0.5, h * 0.78);
        ctx.bezierCurveTo(w * 0.74, h * 0.52, w * 0.72, h * 0.28, w * 0.5, h * 0.21);
        ctx.stroke();
        ctx.setLineDash([]);

        const cx = w * 0.5;
        const cy = h * 0.45;
        const rOut = w * 0.13;
        const rIn = w * 0.055;
        ctx.fillStyle = '#F2C96B';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const r = i % 2 === 0 ? rOut : rIn;
            const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = Math.max(2, w * 0.008);
        ctx.stroke();
    }, { size: 512, roughness: 0.58, metalness: 0.18, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.saddle_brown;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_boot_leather) matByName.mat_boot_leather.color.set(p.leather);
        if (matByName.mat_boot_trim) matByName.mat_boot_trim.color.set(p.trim);
        if (matByName.mat_boot_sole) matByName.mat_boot_sole.color.set(p.sole);
        if (matByName.mat_boot_lining) matByName.mat_boot_lining.color.set(p.lining);
        if (matByName.mat_spur_metal) matByName.mat_spur_metal.color.set(p.metal);
        if (matByName.mat_spur_glow) {
            matByName.mat_spur_glow.color.set(g);
            setDayEmissive(matByName.mat_spur_glow, g, 0.08);
            setNightEmissive(matByName.mat_spur_glow, g, 1.45);
        }
    });

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    const buildSingleBoot = (side) => {
        const sgn = side === 'l' ? 1 : -1;
        const tag = side;
        const bootGroup = makeGroup(`boot_${tag}_root`);
        bootGroup.position.set(sgn * L.pairHalfX, 0, side === 'l' ? 0.016 * S : -0.016 * S);
        bootGroup.rotation.y = side === 'l' ? 0.13 : -0.09;
        animGroup.add(bootGroup);

        const foreSoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.foreW, L.soleH, L.foreD, 0.007 * S, 2, 2.35, 0.94));
        const foreSole = makeMesh(`boot_${tag}_fore_sole`, foreSoleGeo, matSole);
        foreSole.position.set(0, L.soleH * 0.5, L.foreZ);
        bootGroup.add(foreSole);
        foreSoleGeo.dispose();

        const weltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.foreW + 0.008 * S, 0.008 * S, L.foreD + 0.008 * S, 0.003 * S, 1, 2.2));
        const welt = makeMesh(`boot_${tag}_sole_welt`, weltGeo, matTrim);
        welt.position.set(0, L.soleH + 0.002 * S, L.foreZ);
        bootGroup.add(welt);
        weltGeo.dispose();

        const heelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.heelW, L.heelH, L.heelD, 0.008 * S, 2, 2.25, 1.12));
        const heel = makeMesh(`boot_${tag}_riding_heel`, heelGeo, matSole);
        heel.position.set(0, L.heelH * 0.5, L.heelZ);
        bootGroup.add(heel);
        heelGeo.dispose();

        const heelTapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.heelW * 0.90, 0.009 * S, L.heelD * 0.90, 0.003 * S, 1, 2.2));
        const heelTap = makeMesh(`boot_${tag}_heel_tap`, heelTapGeo, matTrim);
        heelTap.position.set(0, 0.0045 * S, L.heelZ);
        bootGroup.add(heelTap);
        heelTapGeo.dispose();

        const archGeo = makeRoundedBox(L.heelW * 0.82, 0.022 * S, 0.092 * S, 0.006 * S, 1, 2.3);
        const arch = makeMesh(`boot_${tag}_arch_shank`, archGeo, matSole);
        arch.position.set(0, L.soleH + 0.015 * S, -0.014 * S);
        arch.rotation.x = 0.24;
        bootGroup.add(arch);
        archGeo.dispose();

        const vampGeo = makeLoftSurface([
            [0, L.heelH + 0.038 * S, L.heelZ - 0.036 * S],
            [0, L.heelH + 0.038 * S, -0.036 * S],
            [0, L.soleH + 0.044 * S, 0.024 * S],
            [0, L.soleH + 0.034 * S, 0.088 * S],
            [0, L.soleH + 0.020 * S, 0.132 * S]
        ], [
            { t: 0.0, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.042 * S },
            { t: 0.30, profile: 'circle', scaleX: 0.050 * S, scaleY: 0.048 * S },
            { t: 0.58, profile: 'circle', scaleX: 0.052 * S, scaleY: 0.042 * S },
            { t: 0.82, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.031 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.018 * S }
        ], { tubularSeg: 14, radialSeg: 14, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true });
        const vamp = markNamedPart(makeMesh(`boot_${tag}_vamp`, vampGeo, matLeather));
        bootGroup.add(vamp);
        vampGeo.dispose();

        const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.heelW + 0.014 * S, 0.064 * S, 0.072 * S, 0.022 * S, 2, 2.4, 0.90));
        const counter = makeMesh(`boot_${tag}_heel_counter`, counterGeo, matTrim);
        counter.position.set(0, L.heelH + 0.028 * S, L.heelZ + 0.002 * S);
        bootGroup.add(counter);
        counterGeo.dispose();

        const shaftGeo = makeLoftSurface([
            [0, L.heelH + 0.032 * S, L.heelZ + 0.014 * S],
            [0, L.ankleY, L.heelZ + 0.018 * S],
            [0, L.ankleY + (L.shaftH - L.ankleY) * 0.52, L.heelZ + 0.014 * S],
            [0, L.shaftH, L.heelZ + 0.010 * S]
        ], [
            { t: 0.0, profile: 'circle', scaleX: L.rAnkleX * 0.96, scaleY: L.rAnkleZ * 0.96 },
            { t: 0.25, profile: 'circle', scaleX: L.rAnkleX, scaleY: L.rAnkleZ },
            { t: 0.65, profile: 'circle', scaleX: L.rCalfX * 0.95, scaleY: L.rCalfZ * 0.95 },
            { t: 1.0, profile: 'circle', scaleX: L.rCalfX, scaleY: L.rCalfZ }
        ], { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });
        const shaft = markNamedPart(makeMesh(`boot_${tag}_shaft`, shaftGeo, matLeather));
        bootGroup.add(shaft);
        shaftGeo.dispose();

        const linerWellGeo = makeLatheProfile([
            [0, L.shaftH - 0.045 * S],
            [L.rCalfX * 0.78, L.shaftH - 0.042 * S],
            [L.rCalfX * 0.84, L.shaftH + 0.003 * S],
            [0, L.shaftH - 0.018 * S]
        ], 16, [1, 1, L.rCalfZ / L.rCalfX]);
        const linerWell = makeMesh(`boot_${tag}_inner_lining`, linerWellGeo, matLining);
        linerWell.position.set(0, 0, L.heelZ + 0.010 * S);
        bootGroup.add(linerWell);
        linerWellGeo.dispose();

        const rimPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const scallop = Math.cos(a * 2) * 0.012 * S;
            rimPts.push([
                Math.cos(a) * L.rCalfX * 0.96,
                L.shaftH + scallop,
                L.heelZ + 0.010 * S + Math.sin(a) * L.rCalfZ * 0.96
            ]);
        }
        const rimGeo = makeTaperedTube(rimPts, 0.0085 * S, 20, 8, { closed: true });
        bootGroup.add(makeMesh(`boot_${tag}_top_piping`, rimGeo, matTrim));
        rimGeo.dispose();

        for (const [es, eTag] of [[-1, 'in'], [1, 'out']]) {
            const xEdge = es * sgn * (L.rCalfX * 0.98);
            const zMid = L.heelZ + 0.010 * S;
            const earPts = [
                [xEdge - es * sgn * 0.005 * S, L.shaftH - 0.022 * S, zMid - 0.014 * S],
                [xEdge + es * sgn * 0.006 * S, L.shaftH + 0.022 * S, zMid - 0.012 * S],
                [xEdge + es * sgn * 0.008 * S, L.shaftH + 0.032 * S, zMid],
                [xEdge + es * sgn * 0.006 * S, L.shaftH + 0.022 * S, zMid + 0.012 * S],
                [xEdge - es * sgn * 0.005 * S, L.shaftH - 0.022 * S, zMid + 0.014 * S]
            ];
            const earGeo = makeTaperedTube(earPts, 0.0065 * S, 10, 6, { profile: 'strap' });
            bootGroup.add(makeMesh(`boot_${tag}_pull_ear_${eTag}`, earGeo, matTrim));
            earGeo.dispose();
        }

        const conchoGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.003 * S], [L.rConcho, -0.003 * S], [L.rConcho, 0.004 * S],
            [L.rConcho * 0.62, 0.008 * S], [0, 0.008 * S]
        ], 12));
        const concho = makeMesh(`boot_${tag}_cuff_concho`, conchoGeo, matMetal);
        concho.position.set(sgn * (L.rCalfX + 0.001 * S), L.shaftH - 0.036 * S, L.heelZ + 0.010 * S);
        concho.rotation.z = -sgn * Math.PI * 0.5;
        bootGroup.add(concho);
        conchoGeo.dispose();

        const conchoGemGeo = new THREE.SphereGeometry(L.rConcho * 0.42, 10, 8);
        const conchoGem = makeMesh(`boot_${tag}_cuff_gem`, conchoGemGeo, matGlow);
        conchoGem.position.set(sgn * (L.rCalfX + 0.007 * S), L.shaftH - 0.036 * S, L.heelZ + 0.010 * S);
        conchoGem.scale.set(0.55, 1.0, 1.0);
        bootGroup.add(conchoGem);
        conchoGemGeo.dispose();

        if (side === 'l') {
            const lacePts = [
                [sgn * (L.rCalfX + 0.005 * S), L.shaftH - 0.036 * S, L.heelZ + 0.010 * S],
                [sgn * (L.rCalfX + 0.015 * S), L.shaftH - 0.072 * S, L.heelZ + 0.018 * S],
                [sgn * (L.rCalfX + 0.011 * S), L.shaftH - 0.112 * S, L.heelZ + 0.024 * S]
            ];
            const laceGeo = makeTaperedTube(lacePts, [0.004 * S, 0.0032 * S, 0.0024 * S], 8, 6);
            bootGroup.add(makeMesh('boot_l_concho_tassel', laceGeo, matTrim));
            laceGeo.dispose();
        } else {
            const keeperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.024 * S, 0.004 * S, 1, 2.3));
            const keeper = makeMesh('boot_r_strap_keeper', keeperGeo, matTrim);
            keeper.position.set(sgn * (L.rCalfX + 0.003 * S), L.shaftH - 0.088 * S, L.heelZ + 0.010 * S);
            bootGroup.add(keeper);
            keeperGeo.dispose();
        }

        const decalH = Math.min(0.15 * S, (L.shaftH - L.ankleY) * 0.62);
        const decalW = L.rCalfZ * 1.15;
        mountSurfaceDecal(`boot_${tag}_stitch_decal`, shaft, matShaftDecal, [decalW, decalH], {
            face: side === 'l' ? '+x' : '-x',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            offsetUV: [0, 0.012 * S],
            parent: bootGroup
        });

        if (hasSpurs) {
            const yokeY = L.heelH + 0.024 * S;
            const yokeR = L.heelW * 0.56 + 0.006 * S;
            const yokePts = [];
            for (let i = 0; i <= 8; i++) {
                const a = -Math.PI * 0.12 + (i / 8) * Math.PI * 1.24;
                yokePts.push([
                    Math.cos(a) * yokeR,
                    yokeY,
                    L.heelZ - Math.sin(a) * (L.heelD * 0.56 + 0.006 * S)
                ]);
            }
            const yokeGeo = makeTaperedTube(yokePts, 0.0072 * S, 14, 8, { profile: 'strap' });
            bootGroup.add(markNamedPart(makeMesh(`boot_${tag}_spur_yoke`, yokeGeo, matMetal)));
            yokeGeo.dispose();

            const zYokeRear = L.heelZ - (L.heelD * 0.56 + 0.005 * S);
            const zRowelCenter = zYokeRear - L.shankLen;
            const yRowelCenter = yokeY + 0.008 * S;

            const shankPts = [
                [0, yokeY, zYokeRear + 0.006 * S],
                [0, yokeY - 0.004 * S, zYokeRear - L.shankLen * 0.35],
                [0, yRowelCenter, zYokeRear - L.shankLen * 0.68]
            ];
            const shankGeo = makeTaperedTube(shankPts, [0.008 * S, 0.0068 * S, 0.0065 * S], 10, 8);
            bootGroup.add(makeMesh(`boot_${tag}_spur_shank`, shankGeo, matMetal));
            shankGeo.dispose();

            const forkBase = [0, yRowelCenter, zYokeRear - L.shankLen * 0.64];
            for (const [fx, fTag] of [[-0.0085 * S, 'r'], [0.0085 * S, 'l']]) {
                makeStrutBetween(
                    `boot_${tag}_spur_fork_${fTag}`,
                    forkBase,
                    [fx, yRowelCenter, zRowelCenter],
                    [0.0042 * S, 0.0036 * S],
                    matMetal,
                    { embed: 0.004 * S, parent: bootGroup }
                );
            }

            makeStrutBetween(
                `boot_${tag}_spur_axle`,
                [-0.011 * S, yRowelCenter, zRowelCenter],
                [0.011 * S, yRowelCenter, zRowelCenter],
                0.0032 * S,
                matMetal,
                { embed: 0.002 * S, parent: bootGroup }
            );

            const rowelPivot = mountPivotAtLocal(`spur_rowel_${tag}_pivot`, bootGroup, [0, yRowelCenter, zRowelCenter], {
                role: 'spur_rowel',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['x'],
                limitsDeg: { x: [-360, 360] },
                idleMotion: { spinRpm: 16, spinAxis: 'x' }
            });
            const rowelPts = makeCogPoints(8, L.rRowel, L.rRowel * 0.38, 0.34);
            const rowelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rowelPts, 0.005 * S, 0.0012 * S, { axis: 'x', bevelSegments: 1 }));
            const rowelMesh = markNamedPart(makeMesh(`boot_${tag}_spur_rowel`, rowelGeo, matMetal));
            attachCenteredSpinMesh(rowelPivot, rowelMesh, 'x');
            rowelGeo.dispose();

            const strapPts = [
                [-yokeR, yokeY, L.heelZ + 0.012 * S],
                [-L.rAnkleX * 1.05, L.vampY + 0.044 * S, -0.014 * S],
                [0, L.vampY + 0.062 * S, 0.012 * S],
                [L.rAnkleX * 1.05, L.vampY + 0.044 * S, -0.014 * S],
                [yokeR, yokeY, L.heelZ + 0.012 * S]
            ];
            const strapGeo = makeTaperedTube(strapPts, 0.0075 * S, 14, 6, { profile: 'strap', aspect: 1.8 });
            bootGroup.add(makeMesh(`boot_${tag}_spur_strap`, strapGeo, matTrim));
            strapGeo.dispose();

            const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.022 * S, 0.024 * S, 0.003 * S, 1, 2.3));
            const buckle = makeMesh(`boot_${tag}_spur_buckle`, buckleGeo, matMetal);
            buckle.position.set(sgn * (L.rAnkleX * 1.08), L.vampY + 0.046 * S, -0.014 * S);
            bootGroup.add(buckle);
            buckleGeo.dispose();

            const spurGemGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
            const spurGem = makeMesh(`boot_${tag}_spur_star_stud`, spurGemGeo, matGlow);
            spurGem.position.set(0, yokeY, zYokeRear - 0.002 * S);
            bootGroup.add(spurGem);
            spurGemGeo.dispose();

            for (const [sx, sTag] of [[-1, 'in'], [1, 'out']]) {
                const stud = makeMesh(`boot_${tag}_yoke_stud_${sTag}`, studGeo, matMetal);
                stud.position.set(sx * yokeR * 1.02, yokeY, L.heelZ + 0.012 * S);
                bootGroup.add(stud);
            }
        }

        if (hasToeTipsAndChains) {
            const toeCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, 0], [0.024 * S, 0.003 * S], [0.036 * S, 0.022 * S], [0.041 * S, 0.044 * S], [0, 0.044 * S]
            ], 12, [1.05, 1.0, 0.68]));
            const toeCap = markNamedPart(makeMesh(`boot_${tag}_toe_tip`, toeCapGeo, matMetal));
            toeCap.position.set(0, L.soleH + 0.022 * S, 0.141 * S);
            toeCap.rotation.x = -Math.PI * 0.5;
            bootGroup.add(toeCap);
            toeCapGeo.dispose();

            const heelGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.heelW + 0.018 * S, 0.028 * S, 0.048 * S, 0.010 * S, 2, 2.3));
            const heelGuard = makeMesh(`boot_${tag}_heel_guard`, heelGuardGeo, matMetal);
            heelGuard.position.set(0, L.heelH + 0.004 * S, L.heelZ - 0.014 * S);
            bootGroup.add(heelGuard);
            heelGuardGeo.dispose();

            const ringX = sgn * (L.rAnkleX + 0.009 * S);
            const ringY = L.heelH + 0.044 * S;
            const ringZ = -0.036 * S;
            const ringPts = [];
            for (let i = 0; i < 12; i++) {
                const a = (i / 12) * Math.PI * 2;
                ringPts.push([ringX, ringY + Math.cos(a) * L.rRing, ringZ + Math.sin(a) * L.rRing]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.0038 * S, 14, 6, { closed: true });
            bootGroup.add(makeMesh(`boot_${tag}_harness_ring`, ringGeo, matMetal));
            ringGeo.dispose();

            const hFrontPts = [
                [ringX, ringY, ringZ + L.rRing * 0.85],
                [sgn * 0.034 * S, L.vampY + 0.038 * S, 0.026 * S],
                [0, L.vampY + 0.046 * S, 0.034 * S],
                [-sgn * 0.048 * S, L.vampY + 0.030 * S, 0.008 * S]
            ];
            const hFrontGeo = makeTaperedTube(hFrontPts, 0.006 * S, 10, 6, { profile: 'strap', aspect: 1.6 });
            bootGroup.add(makeMesh(`boot_${tag}_harness_strap_f`, hFrontGeo, matTrim));
            hFrontGeo.dispose();

            const chainPts = [
                [ringX, ringY - L.rRing * 0.85, ringZ],
                [sgn * 0.036 * S, L.soleH + 0.006 * S, -0.022 * S],
                [0, L.soleH + 0.004 * S, -0.020 * S],
                [-sgn * 0.044 * S, L.soleH + 0.012 * S, -0.024 * S]
            ];
            const chainGeo = makeTaperedTube(chainPts, 0.0042 * S, 10, 6);
            bootGroup.add(makeMesh(`boot_${tag}_arch_chain`, chainGeo, matMetal));
            chainGeo.dispose();
        }

        addAutoCollider(bootGroup, {
            name: `col_boot_${tag}`,
            type: 'box',
            parentNode: bootGroup,
            layer: 'pickup'
        });

        return bootGroup;
    };

    buildSingleBoot('l');
    buildSingleBoot('r');
    studGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.shaftH * 0.48, 0], [0, 0, 0], { provides: 'pickup' });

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