// Asset: leather_boots | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Style: vinyl_chibi
// Pair of chunky sculpted adventurer leather boots with lugged soles, laces, cuffs, buckles & rune charm.

export const meta = {
    id: 'leather_boots',
    name: 'Adventurer Leather Boots',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'equippable_footwear'],
    sceneTags: ['boots', 'leather', 'footwear', 'armor', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ranger_chestnut', options: ['ranger_chestnut', 'shadow_obsidian', 'paladin_russet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        shaftHeight: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.30, step: 0.05 },
        hasCuffAndBuckles: { type: 'boolean', group: 'structure', default: true },
        hasToeArmor: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ranger Chestnut',
            values: { colorway: 'ranger_chestnut', accentColor: '', shaftHeight: 1.0, hasCuffAndBuckles: true, hasToeArmor: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Short Scout Ankle Boots',
            values: { colorway: 'ranger_chestnut', accentColor: '', shaftHeight: 0.75, hasCuffAndBuckles: false, hasToeArmor: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Paladin High Greave Boots',
            values: { colorway: 'paladin_russet', accentColor: '', shaftHeight: 1.30, hasCuffAndBuckles: true, hasToeArmor: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Night Shadowstalker',
            values: { colorway: 'shadow_obsidian', accentColor: '#00E5FF', shaftHeight: 1.05, hasCuffAndBuckles: true, hasToeArmor: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Soft Cuffed Traveler',
            values: { colorway: 'paladin_russet', accentColor: '#FF9E2C', shaftHeight: 1.15, hasCuffAndBuckles: true, hasToeArmor: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['leather_bracers', 'adventurer_backpack', 'ranger_cloak', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, mountPivotAtLocal,
        makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ranger_chestnut', 'shadow_obsidian', 'paladin_russet'], 'ranger_chestnut');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const shaftHeight = clamp(options.shaftHeight, 0.75, 1.30, 1.0);
    const hasCuffAndBuckles = options.hasCuffAndBuckles !== undefined ? Boolean(options.hasCuffAndBuckles) : true;
    const hasToeArmor = options.hasToeArmor !== undefined ? Boolean(options.hasToeArmor) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, shaftHeight, hasCuffAndBuckles, hasToeArmor, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        ranger_chestnut: {
            leather: '#7A4B2A',
            cuff: '#A97448',
            sole: '#2B2320',
            liner: '#3B2216',
            metal: '#D4A24C',
            lace: '#E0C79E',
            gem: '#FF9E2C'
        },
        shadow_obsidian: {
            leather: '#353A44',
            cuff: '#525A69',
            sole: '#1D2026',
            liner: '#23262E',
            metal: '#9CA8B8',
            lace: '#8B95A5',
            gem: '#00E5FF'
        },
        paladin_russet: {
            leather: '#8C3E2F',
            cuff: '#C69162',
            sole: '#2E2320',
            liner: '#42221B',
            metal: '#E2B659',
            lace: '#F2E0C4',
            gem: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ranger_chestnut;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        pairHalfX: 0.118 * S,
        soleH: 0.036 * S,
        heelExtraH: 0.014 * S,
        footLen: 0.275 * S,
        footRearZ: 0.115 * S,
        footFrontZ: 0.160 * S,
        footHalfW: 0.068 * S,
        heelHalfW: 0.056 * S,
        shaftBaseY: 0.050 * S,
        shaftTopY: (0.050 + 0.265 * shaftHeight) * S,
        rAnkleX: 0.052 * S,
        rAnkleZ: 0.060 * S,
        rCalfX: (0.060 + 0.008 * (shaftHeight - 0.75)) * S,
        rCalfZ: (0.068 + 0.008 * (shaftHeight - 0.75)) * S,
        cuffH: 0.072 * S,
        rGem: 0.017 * S
    });

    const matLeather = makeMat('mat_boot_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather', weathering: 'subtle'
    });
    const matCuff = makeMat('mat_boot_cuff', 'secondary_trim', {
        color: pal.cuff, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matSole = makeMat('mat_boot_sole', 'stone_mineral', {
        color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
    });
    const matLiner = makeMat('mat_boot_liner', 'cloth_accent', {
        color: pal.liner, roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matMetal = makeMat('mat_boot_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLace = makeMat('mat_boot_lace', 'cloth_accent', {
        color: pal.lace, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
    });
    const matGem = makeMat('mat_boot_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.25,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_boot_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#4A2B18';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E2B659';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF0CC';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4 - Math.PI * 0.5;
            const r = i % 2 === 0 ? rad * 0.58 : rad * 0.24;
            const px = cx + Math.cos(a) * r;
            const py = cy + Math.sin(a) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ranger_chestnut;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_boot_leather) matByName.mat_boot_leather.color.set(p.leather);
        if (matByName.mat_boot_cuff) matByName.mat_boot_cuff.color.set(p.cuff);
        if (matByName.mat_boot_sole) matByName.mat_boot_sole.color.set(p.sole);
        if (matByName.mat_boot_liner) matByName.mat_boot_liner.color.set(p.liner);
        if (matByName.mat_boot_metal) matByName.mat_boot_metal.color.set(p.metal);
        if (matByName.mat_boot_lace) matByName.mat_boot_lace.color.set(p.lace);
        if (matByName.mat_boot_gem) {
            matByName.mat_boot_gem.color.set(g);
            setDayEmissive(matByName.mat_boot_gem, g, 0.25);
            setNightEmissive(matByName.mat_boot_gem, g, 1.45);
        }
    });

    const vampArchProfile = [];
    const vampSegs = 14;
    for (let i = 0; i < vampSegs; i++) {
        const a = (i / vampSegs) * Math.PI * 2;
        const cx = Math.cos(a);
        const sy = Math.sin(a);
        const py = sy >= 0 ? Math.pow(sy, 0.85) : sy * 0.18;
        vampArchProfile.push([cx, py]);
    }

    const soleProfile2D = [
        [0, -L.footRearZ],
        [L.heelHalfW * 0.88, -L.footRearZ * 0.86],
        [L.heelHalfW, -L.footRearZ * 0.35],
        [L.heelHalfW * 0.86, 0.005 * S],
        [L.footHalfW * 1.02, L.footFrontZ * 0.44],
        [L.footHalfW * 0.92, L.footFrontZ * 0.82],
        [L.footHalfW * 0.42, L.footFrontZ],
        [0, L.footFrontZ * 1.03],
        [-L.footHalfW * 0.42, L.footFrontZ],
        [-L.footHalfW * 0.92, L.footFrontZ * 0.82],
        [-L.footHalfW * 1.02, L.footFrontZ * 0.44],
        [-L.heelHalfW * 0.86, 0.005 * S],
        [-L.heelHalfW, -L.footRearZ * 0.35],
        [-L.heelHalfW * 0.88, -L.footRearZ * 0.86]
    ];

    const heelPad2D = [
        [0, -L.footRearZ * 0.94],
        [L.heelHalfW * 0.82, -L.footRearZ * 0.82],
        [L.heelHalfW * 0.90, -L.footRearZ * 0.25],
        [L.heelHalfW * 0.78, -0.020 * S],
        [-L.heelHalfW * 0.78, -0.020 * S],
        [-L.heelHalfW * 0.90, -L.footRearZ * 0.25],
        [-L.heelHalfW * 0.82, -L.footRearZ * 0.82]
    ];

    const eyeletGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.007 * S, 8);
    const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bootGroup = markNamedPart(makeGroup(`boot_${side}_group`));
        bootGroup.position.set(sgn * L.pairHalfX, 0, sgn * 0.018 * S);
        bootGroup.rotation.y = side === 'l' ? 0.16 : -0.11;
        animGroup.add(bootGroup);

        const soleGeo = makeBeveledExtrude(soleProfile2D, L.soleH, 0.005 * S, {
            axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
        });
        const soleMesh = markNamedPart(makeMesh(`boot_sole_${side}`, soleGeo, matSole));
        soleMesh.position.set(0, L.soleH * 0.5 + L.heelExtraH, 0);
        bootGroup.add(soleMesh);
        soleGeo.dispose();

        const heelGeo = makeBeveledExtrude(heelPad2D, L.heelExtraH + 0.006 * S, 0.003 * S, {
            axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
        });
        const heelMesh = makeMesh(`boot_heel_${side}`, heelGeo, matSole);
        heelMesh.position.set(0, (L.heelExtraH + 0.006 * S) * 0.5, 0);
        bootGroup.add(heelMesh);
        heelGeo.dispose();

        const lugZList = [0.042 * S, 0.088 * S, 0.128 * S];
        const lugWList = [L.footHalfW * 1.62, L.footHalfW * 1.56, L.footHalfW * 1.18];
        for (let li = 0; li < lugZList.length; li++) {
            const lug = makeMesh(
                `boot_tread_lug_${li + 1}_${side}`,
                makeRoundedBox(lugWList[li], L.heelExtraH + 0.006 * S, 0.022 * S, 0.004 * S, 1, 2.4),
                matSole
            );
            lug.position.set(0, (L.heelExtraH + 0.006 * S) * 0.5, lugZList[li]);
            bootGroup.add(lug);
        }

        const weltPts = soleProfile2D.map(([px, pz]) => [px * 0.99, L.soleH + L.heelExtraH + 0.003 * S, pz * 0.99]);
        const weltGeo = makeTaperedTube(weltPts, 0.0065 * S, 24, 6, { closed: true, profile: 'round' });
        bootGroup.add(makeMesh(`boot_welt_${side}`, weltGeo, matCuff));
        weltGeo.dispose();

        const soleTopY = L.soleH + L.heelExtraH;
        const vampGeo = makeLoftSurface(
            [
                [0, soleTopY + 0.004 * S, -L.footRearZ * 0.88],
                [0, soleTopY + 0.005 * S, -0.020 * S],
                [0, soleTopY + 0.006 * S, 0.055 * S],
                [0, soleTopY + 0.005 * S, 0.118 * S],
                [0, soleTopY + 0.003 * S, L.footFrontZ * 0.94]
            ],
            [
                { t: 0.0, profile: vampArchProfile, scaleX: L.heelHalfW * 0.90, scaleY: 0.068 * S },
                { t: 0.30, profile: vampArchProfile, scaleX: L.heelHalfW * 0.94, scaleY: 0.088 * S },
                { t: 0.62, profile: vampArchProfile, scaleX: L.footHalfW * 0.94, scaleY: 0.072 * S },
                { t: 0.88, profile: vampArchProfile, scaleX: L.footHalfW * 0.86, scaleY: 0.056 * S },
                { t: 1.0, profile: vampArchProfile, scaleX: L.footHalfW * 0.40, scaleY: 0.024 * S }
            ],
            { tubularSeg: 18, radialSeg: vampSegs, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
        );
        bootGroup.add(markNamedPart(makeMesh(`boot_vamp_${side}`, vampGeo, matLeather)));
        vampGeo.dispose();

        const shaftCenterZ = -0.028 * S;
        const shaftSpan = L.shaftTopY - L.shaftBaseY;
        const shaftGeo = makeLoftSurface(
            [
                [0, L.shaftBaseY, shaftCenterZ],
                [0, L.shaftBaseY + shaftSpan * 0.36, shaftCenterZ + 0.004 * S],
                [0, L.shaftBaseY + shaftSpan * 0.72, shaftCenterZ + 0.008 * S],
                [0, L.shaftTopY, shaftCenterZ + 0.011 * S]
            ],
            [
                { t: 0.0, profile: 'circle', scaleX: L.rAnkleX * 1.04, scaleY: L.rAnkleZ * 1.08 },
                { t: 0.36, profile: 'circle', scaleX: L.rAnkleX * 0.96, scaleY: L.rAnkleZ * 1.00 },
                { t: 0.72, profile: 'circle', scaleX: L.rCalfX * 0.96, scaleY: L.rCalfZ * 0.98 },
                { t: 1.0, profile: 'circle', scaleX: L.rCalfX, scaleY: L.rCalfZ }
            ],
            { tubularSeg: 16, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
        );
        const shaftMesh = markNamedPart(makeMesh(`boot_shaft_${side}`, shaftGeo, matLeather));
        bootGroup.add(shaftMesh);
        shaftGeo.dispose();

        const linerDepth = Math.min(0.085 * S, shaftSpan * 0.48);
        const linerGeo = makeLatheProfile([
            [0, L.shaftTopY - linerDepth],
            [L.rCalfX * 0.72, L.shaftTopY - linerDepth],
            [L.rCalfX * 0.80, L.shaftTopY + 0.004 * S],
            [L.rCalfX * 0.94, L.shaftTopY + 0.004 * S],
            [L.rCalfX * 0.94, L.shaftTopY - 0.014 * S],
            [L.rCalfX * 0.84, L.shaftTopY - 0.014 * S],
            [L.rCalfX * 0.76, L.shaftTopY - linerDepth + 0.010 * S],
            [0, L.shaftTopY - linerDepth + 0.010 * S]
        ], 16, [1, 1, L.rCalfZ / L.rCalfX]);
        const linerMesh = makeMesh(`boot_inner_liner_${side}`, linerGeo, matLiner);
        linerMesh.position.set(0, 0, shaftCenterZ + 0.011 * S);
        bootGroup.add(linerMesh);
        linerGeo.dispose();

        const tongueH = shaftSpan * 0.76;
        const tongueMesh = makeMesh(
            `boot_tongue_${side}`,
            makeRoundedBox(L.rAnkleX * 0.92, tongueH, 0.020 * S, 0.008 * S, 2, 2.4),
            matCuff
        );
        tongueMesh.position.set(0, L.shaftBaseY + tongueH * 0.56, shaftCenterZ + L.rAnkleZ * 0.96);
        tongueMesh.rotation.x = -0.14;
        bootGroup.add(tongueMesh);

        const backSeamH = shaftSpan * 0.88;
        const backSeam = makeMesh(
            `boot_back_seam_${side}`,
            makeRoundedBox(0.022 * S, backSeamH, 0.014 * S, 0.005 * S, 1, 2.3),
            matCuff
        );
        backSeam.position.set(0, L.shaftBaseY + backSeamH * 0.52, shaftCenterZ - L.rCalfZ * 0.94);
        backSeam.rotation.x = 0.04;
        bootGroup.add(backSeam);

        const pullTabPts = [
            [0, L.shaftTopY - 0.024 * S, shaftCenterZ - L.rCalfZ * 0.84],
            [0, L.shaftTopY + 0.022 * S, shaftCenterZ - L.rCalfZ * 1.10],
            [0, L.shaftTopY + 0.036 * S, shaftCenterZ - L.rCalfZ * 0.94],
            [0, L.shaftTopY + 0.004 * S, shaftCenterZ - L.rCalfZ * 0.80]
        ];
        const pullTabGeo = makeTaperedTube(pullTabPts, 0.0075 * S, 12, 6, { profile: 'strap', widthHint: [1, 0, 0] });
        bootGroup.add(makeMesh(`boot_pull_tab_${side}`, pullTabGeo, matCuff));
        pullTabGeo.dispose();

        const heelCounter = makeMesh(
            `boot_heel_counter_${side}`,
            makeRoundedBox(L.heelHalfW * 1.72, 0.056 * S, 0.036 * S, 0.012 * S, 2, 2.4),
            matCuff
        );
        heelCounter.position.set(0, soleTopY + 0.030 * S, -L.footRearZ * 0.68);
        bootGroup.add(heelCounter);

        const laceLevels = [0.22, 0.38, 0.54, 0.70];
        for (let i = 0; i < laceLevels.length; i++) {
            const frac = laceLevels[i];
            const ly = L.shaftBaseY + shaftSpan * frac;
            const lz = shaftCenterZ + (L.rAnkleZ + (L.rCalfZ - L.rAnkleZ) * frac) * 1.06 + (1 - frac) * 0.016 * S;
            const lx = (L.rAnkleX * 0.54) + frac * 0.005 * S;

            const laceGeo = makeTaperedTube(
                [[-lx, ly, lz - 0.004 * S], [0, ly + 0.006 * S, lz + 0.008 * S], [lx, ly, lz - 0.004 * S]],
                0.0055 * S, 8, 6, { profile: 'round' }
            );
            bootGroup.add(makeMesh(`boot_lace_${i + 1}_${side}`, laceGeo, matLace));
            laceGeo.dispose();

            for (const es of [-1, 1]) {
                const ey = makeMesh(`boot_eyelet_${i + 1}_${es > 0 ? 'a' : 'b'}_${side}`, eyeletGeo, matMetal);
                ey.position.set(es * (lx + 0.003 * S), ly, lz - 0.003 * S);
                ey.rotation.x = Math.PI * 0.5;
                bootGroup.add(ey);
            }
        }

        if (side === 'r') {
            const topY = L.shaftBaseY + shaftSpan * 0.72;
            const topZ = shaftCenterZ + L.rCalfZ * 1.06;
            const knot = makeMesh(`boot_lace_knot_${side}`, makeRoundedBox(0.022 * S, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.3), matLace);
            knot.position.set(0, topY + 0.006 * S, topZ + 0.009 * S);
            bootGroup.add(knot);

            for (const ts of [-1, 1]) {
                const tailGeo = makeTaperedTube(
                    [[0, topY + 0.004 * S, topZ + 0.010 * S], [ts * 0.018 * S, topY - 0.018 * S, topZ + 0.016 * S], [ts * 0.026 * S, topY - 0.044 * S, topZ + 0.012 * S]],
                    [0.005 * S, 0.0035 * S], 8, 6, { profile: 'round' }
                );
                bootGroup.add(makeMesh(`boot_lace_tail_${ts > 0 ? 'l' : 'r'}_${side}`, tailGeo, matLace));
                tailGeo.dispose();
            }
        }

        if (hasCuffAndBuckles) {
            const cuffBotY = L.shaftTopY - L.cuffH;
            const cuffTopY = L.shaftTopY + 0.009 * S;
            const cuffGeo = makeLoftSurface(
                [
                    [0, cuffBotY, shaftCenterZ + 0.007 * S],
                    [0, cuffBotY + L.cuffH * 0.55, shaftCenterZ + 0.009 * S],
                    [0, cuffTopY, shaftCenterZ + 0.011 * S]
                ],
                [
                    { t: 0.0, profile: 'circle', scaleX: L.rCalfX + 0.012 * S, scaleY: L.rCalfZ + 0.012 * S },
                    { t: 0.55, profile: 'circle', scaleX: L.rCalfX + 0.015 * S, scaleY: L.rCalfZ + 0.015 * S },
                    { t: 1.0, profile: 'circle', scaleX: L.rCalfX + 0.010 * S, scaleY: L.rCalfZ + 0.010 * S }
                ],
                { tubularSeg: 10, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
            );
            const cuffMesh = markNamedPart(makeMesh(`boot_cuff_${side}`, cuffGeo, matCuff));
            bootGroup.add(cuffMesh);
            cuffGeo.dispose();

            const strapYs = [L.shaftBaseY + shaftSpan * 0.24, L.shaftTopY - L.cuffH * 0.52];
            for (let si = 0; si < strapYs.length; si++) {
                const sy = strapYs[si];
                const isUpper = si === 1;
                const rSx = (isUpper ? L.rCalfX + 0.017 * S : L.rAnkleX + 0.010 * S);
                const rSz = (isUpper ? L.rCalfZ + 0.017 * S : L.rAnkleZ + 0.010 * S);
                const strapPts = [];
                for (let k = 0; k < 16; k++) {
                    const a = (k / 16) * Math.PI * 2;
                    strapPts.push([Math.cos(a) * rSx, sy, shaftCenterZ + 0.008 * S + Math.sin(a) * rSz]);
                }
                const strapGeo = makeTaperedTube(strapPts, 0.0085 * S, 20, 6, { closed: true, profile: 'strap', widthHint: [0, 1, 0] });
                bootGroup.add(makeMesh(`boot_strap_${si + 1}_${side}`, strapGeo, matLeather));
                strapGeo.dispose();

                const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.030 * S, 0.034 * S, 0.004 * S, 2, 2.5));
                const buckleMesh = makeMesh(`boot_buckle_${si + 1}_${side}`, buckleGeo, matMetal);
                buckleMesh.position.set(sgn * (rSx + 0.005 * S), sy, shaftCenterZ + 0.008 * S);
                bootGroup.add(buckleMesh);
                buckleGeo.dispose();

                const pinMesh = makeMesh(
                    `boot_buckle_pin_${si + 1}_${side}`,
                    makeRoundedBox(0.007 * S, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.2),
                    matMetal
                );
                pinMesh.position.set(sgn * (rSx + 0.011 * S), sy, shaftCenterZ + 0.008 * S);
                bootGroup.add(pinMesh);
            }

            mountSurfaceDecal(`boot_crest_decal_${side}`, cuffMesh, matCrest, [0.038 * S, 0.038 * S], {
                face: side === 'l' ? '+x' : '-x',
                shape: 'circle',
                surfaceOffset: 0.0045,
                conformToSurface: 'auto',
                offsetUV: [0, 0.010 * S],
                parent: bootGroup
            });
        }

        if (hasToeArmor) {
            const toeCapGeo = bakeConvexEdgeHighlight(makeLoftSurface(
                [
                    [0, soleTopY + 0.006 * S, 0.088 * S],
                    [0, soleTopY + 0.005 * S, 0.126 * S],
                    [0, soleTopY + 0.003 * S, L.footFrontZ * 0.99]
                ],
                [
                    { t: 0.0, profile: vampArchProfile, scaleX: L.footHalfW * 0.97, scaleY: 0.068 * S },
                    { t: 0.55, profile: vampArchProfile, scaleX: L.footHalfW * 0.89, scaleY: 0.056 * S },
                    { t: 1.0, profile: vampArchProfile, scaleX: L.footHalfW * 0.44, scaleY: 0.028 * S }
                ],
                { tubularSeg: 10, radialSeg: vampSegs, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
            ));
            bootGroup.add(markNamedPart(makeMesh(`boot_toe_armor_${side}`, toeCapGeo, matMetal)));
            toeCapGeo.dispose();

            for (let ri = -1; ri <= 1; ri++) {
                const riv = makeMesh(`boot_toe_rivet_${ri + 2}_${side}`, rivetGeo, matMetal);
                riv.position.set(ri * 0.026 * S, soleTopY + (ri === 0 ? 0.068 : 0.052) * S, 0.094 * S);
                bootGroup.add(riv);
            }

            const heelPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.heelHalfW * 1.48, 0.028 * S, 0.020 * S, 0.005 * S, 2, 2.4));
            const heelPlate = makeMesh(`boot_heel_plate_${side}`, heelPlateGeo, matMetal);
            heelPlate.position.set(0, soleTopY + 0.020 * S, -L.footRearZ * 0.84);
            bootGroup.add(heelPlate);
            heelPlateGeo.dispose();
        }

        if (side === 'l') {
            const charmBaseY = L.shaftBaseY + shaftSpan * 0.24;
            const charmX = L.rAnkleX + 0.024 * S;
            const charmZ = shaftCenterZ + 0.036 * S;
            const charmStrapGeo = makeTaperedTube(
                [[L.rAnkleX + 0.008 * S, charmBaseY + 0.012 * S, charmZ - 0.012 * S], [charmX, charmBaseY - 0.016 * S, charmZ]],
                0.005 * S, 8, 6, { profile: 'strap' }
            );
            bootGroup.add(makeMesh('boot_charm_strap_l', charmStrapGeo, matLeather));
            charmStrapGeo.dispose();

            const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', bootGroup, [charmX, charmBaseY - 0.028 * S, charmZ], {
                role: 'energy_core',
                kind: 'rigid_pivot',
                order: 'XYZ',
                axes: ['y'],
                limitsDeg: { y: [-360, 360] },
                idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
            }));
            const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rGem * 1.6, L.rGem * 2.2, L.rGem * 0.9, 0.004 * S, 1, 2.4));
            corePivot.add(makeMesh('boot_charm_bezel_l', bezelGeo, matMetal));
            bezelGeo.dispose();
            const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
            corePivot.add(markNamedPart(makeMesh('boot_rune_gem_l', gemGeo, matGem, false)));
            gemGeo.dispose();
        } else {
            const studGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.62, 0));
            const studGem = makeMesh('boot_heel_rune_r', studGemGeo, matGem, false);
            studGem.position.set(0, soleTopY + 0.034 * S, -L.footRearZ * 0.91);
            bootGroup.add(studGem);
            studGemGeo.dispose();
        }
    }

    eyeletGeo.dispose();
    rivetGeo.dispose();

    addSocket('pickup_center', animGroup, [0, L.shaftTopY * 0.48, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_leather_boots', type: 'box', parentNode: animGroup, layer: 'pickup' });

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