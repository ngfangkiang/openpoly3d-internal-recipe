// Asset: creature_venom_sac | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (handheld_showcase) | Translucent venom gland, opaque glowing core, chitin cradle & specimen tag

export const meta = {
    id: 'creature_venom_sac',
    name: 'Creature Venom Sac',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_reagent'],
    sceneTags: ['venom', 'sac', 'monster_drop', 'reagent', 'alchemy', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        venomType: { type: 'select', group: 'style', default: 'viper_acid', options: ['viper_acid', 'arachnid_violet', 'wyvern_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        fillRatio: { type: 'number', group: 'proportion', default: 0.74, min: 0.45, max: 0.90, step: 0.05 },
        hasChitinCradle: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Viper Acid Sac', values: { venomType: 'viper_acid', accentColor: '', fillRatio: 0.74, hasChitinCradle: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Spider Gland', values: { venomType: 'arachnid_violet', accentColor: '', fillRatio: 0.45, hasChitinCradle: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Elder Wyvern Sac', values: { venomType: 'wyvern_crimson', accentColor: '', fillRatio: 0.90, hasChitinCradle: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Luminous Toxic Brew', values: { venomType: 'viper_acid', accentColor: '#39FF14', fillRatio: 0.80, hasChitinCradle: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Arachnid Sac', values: { venomType: 'arachnid_violet', accentColor: '#C84BFF', fillRatio: 0.65, hasChitinCradle: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['venomous_fang_dagger', 'alchemist_reagent_rack', 'swamp_viper_companion', 'toxic_miasma_vfx'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const venomType = pick(options.venomType, ['viper_acid', 'arachnid_violet', 'wyvern_crimson'], 'viper_acid');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const fillRatio = clamp(options.fillRatio, 0.45, 0.90, 0.74);
    const hasChitinCradle = options.hasChitinCradle !== undefined ? Boolean(options.hasChitinCradle) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ venomType, accentColor, fillRatio, hasChitinCradle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags,
        rarity: venomType === 'wyvern_crimson' ? 'legendary' : (venomType === 'arachnid_violet' ? 'epic' : 'rare')
    });

    const PALETTES = {
        viper_acid: {
            membrane: '#8CE09B', venom: '#59E838', chitin: '#2D4A36',
            bone: '#E6DCC8', leather: '#5A3A22', brass: '#D4A24C', wax: '#B83344', tagBg: '#EADAB8'
        },
        arachnid_violet: {
            membrane: '#B496E6', venom: '#A84BFF', chitin: '#3A2B4C',
            bone: '#DFD8E8', leather: '#4B3224', brass: '#C49A52', wax: '#7A286E', tagBg: '#E6D9C2'
        },
        wyvern_crimson: {
            membrane: '#E6998C', venom: '#FF3B4E', chitin: '#4E2A28',
            bone: '#EBD9C3', leather: '#4A2B1D', brass: '#E0AC48', wax: '#8F1E28', tagBg: '#EBD6B3'
        }
    };
    const pal = PALETTES[venomType] || PALETTES.viper_acid;
    const venomHex = resolveHex(accentColor, pal.venom);

    const L = strictLayout({
        S,
        rBelly: 0.146 * S,
        bodyH: 0.275 * S,
        neckH: 0.088 * S,
        rNeck: 0.044 * S,
        liqBotY: 0.018 * S,
        coreCenterY: 0.125 * S,
        tagW: 0.058 * S,
        tagH: 0.074 * S,
        tagD: 0.010 * S,
        rStud: 0.0085 * S,
        rBubble: 0.013 * S
    });

    const matMembrane = makeMat('mat_sac_membrane', 'glass_clear', {
        color: pal.membrane, roughness: 0.14, metalness: 0.06,
        transparent: true, opacity: 0.46, side: THREE.FrontSide, depthWrite: false
    });
    const matVenomCore = makeMat('mat_venom_core', 'emissive_core', {
        color: venomHex, roughness: 0.16, metalness: 0.04,
        emissive: venomHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: venomHex, dayEmissiveIntensity: 0.32,
        nightEmissive: venomHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matChitin = makeMat('mat_sac_chitin', 'secondary_trim', {
        color: pal.chitin, roughness: 0.56, metalness: 0.06, microKind: 'scales', aoMode: 'warm'
    });
    const matBone = makeMat('mat_sac_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.68, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matLeather = makeMat('mat_sac_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_sac_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matTag = makeMat('mat_sac_tag', 'wood_natural', {
        color: pal.tagBg, roughness: 0.86, metalness: 0.0, microKind: 'cork', aoMode: 'warm'
    });
    const matWax = makeMat('mat_sac_wax', 'organic_skin', {
        color: pal.wax, roughness: 0.38, metalness: 0.04, aoMode: 'warm'
    });

    const matTagDecal = makeCanvasDecal('mat_sac_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#4A311E';
        ctx.lineWidth = 8;
        ctx.strokeRect(14, 14, w - 28, h - 28);
        ctx.fillStyle = '#2B3A24';
        ctx.beginPath();
        ctx.moveTo(w * 0.36, h * 0.22);
        ctx.quadraticCurveTo(w * 0.44, h * 0.44, w * 0.41, h * 0.58);
        ctx.quadraticCurveTo(w * 0.33, h * 0.44, w * 0.36, h * 0.22);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(w * 0.64, h * 0.22);
        ctx.quadraticCurveTo(w * 0.56, h * 0.44, w * 0.59, h * 0.58);
        ctx.quadraticCurveTo(w * 0.67, h * 0.44, w * 0.64, h * 0.22);
        ctx.fill();
        ctx.fillStyle = venomHex;
        ctx.beginPath();
        ctx.arc(w * 0.50, h * 0.63, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3B2516';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VENOM', w * 0.50, h * 0.83, w * 0.78);
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0, transparent: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.venomType] || PALETTES.viper_acid;
        const vHex = rHex(applied.accentColor, p.venom);
        if (matByName.mat_sac_membrane) matByName.mat_sac_membrane.color.set(p.membrane);
        if (matByName.mat_sac_chitin) matByName.mat_sac_chitin.color.set(p.chitin);
        if (matByName.mat_sac_bone) matByName.mat_sac_bone.color.set(p.bone);
        if (matByName.mat_sac_leather) matByName.mat_sac_leather.color.set(p.leather);
        if (matByName.mat_sac_brass) matByName.mat_sac_brass.color.set(p.brass);
        if (matByName.mat_sac_wax) matByName.mat_sac_wax.color.set(p.wax);
        if (matByName.mat_sac_tag) matByName.mat_sac_tag.color.set(p.tagBg);
        if (matByName.mat_venom_core) {
            matByName.mat_venom_core.color.set(vHex);
            setDayEmissive(matByName.mat_venom_core, vHex, 0.32);
            setNightEmissive(matByName.mat_venom_core, vHex, 1.35);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, y / L.bodyH));
        const lobe = Math.sin(Math.pow(u, 0.74) * Math.PI);
        const basePad = (1 - u) * (1 - u) * L.rBelly * 0.38;
        return L.rNeck * (0.48 + 0.52 * u) + (L.rBelly - L.rNeck * 0.72) * lobe + basePad * 0.45;
    };

    const sacPairs = [[0, 0]];
    for (let i = 0; i <= 10; i++) {
        const y = (i / 10) * L.bodyH;
        sacPairs.push([evalOuterR(y), y]);
    }
    sacPairs.push([L.rNeck * 0.94, L.bodyH + L.neckH * 0.48]);
    sacPairs.push([L.rNeck * 1.18, L.bodyH + L.neckH * 0.88]);
    sacPairs.push([L.rNeck * 0.82, L.bodyH + L.neckH]);
    sacPairs.push([0, L.bodyH + L.neckH]);

    const outerSacGeo = makeLatheProfile(sacPairs, 20);
    animGroup.add(markNamedPart(makeMesh('sac_outer_membrane', outerSacGeo, matMembrane, false)));
    outerSacGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-180, 180] },
        idleMotion: {
            bobAmpMeters: roleProfile.idleMotion ? Math.min(0.008 * S, roleProfile.idleMotion.bobAmpMeters * S) : 0.006 * S,
            bobHz: 0.9
        }
    });

    const liqTopY = L.liqBotY + (L.bodyH - 0.036 * S) * fillRatio;
    const corePairs = [[0, L.liqBotY - L.coreCenterY]];
    for (let i = 0; i <= 8; i++) {
        const y = L.liqBotY + (i / 8) * (liqTopY - L.liqBotY);
        const r = evalOuterR(y) * (i === 0 ? 0.76 : 0.84);
        corePairs.push([r, y - L.coreCenterY]);
    }
    corePairs.push([0, liqTopY - L.coreCenterY]);

    const innerVenomGeo = makeLatheProfile(corePairs, 16);
    corePivot.add(markNamedPart(makeMesh('sac_inner_venom_core', innerVenomGeo, matVenomCore, false)));
    innerVenomGeo.dispose();

    const bubbleGeo = new THREE.SphereGeometry(L.rBubble, 8, 6);
    const bubbleSpecs = [
        [1, 0.026, 0.34, 0.024, 1.05],
        [2, -0.030, 0.50, -0.018, 0.88],
        [3, 0.012, 0.66, -0.026, 0.74],
        [4, -0.018, 0.28, 0.028, 0.92]
    ];
    for (const [bi, bx, byFrac, bz, bScale] of bubbleSpecs) {
        const worldY = Math.max(L.liqBotY + 0.020 * S, Math.min(liqTopY - 0.018 * S, L.bodyH * byFrac));
        const bub = makeMesh(`sac_venom_bubble_${bi}`, bubbleGeo, matVenomCore, false);
        bub.position.set(bx * S, worldY - L.coreCenterY, bz * S);
        bub.scale.setScalar(bScale);
        corePivot.add(bub);
    }
    bubbleGeo.dispose();

    const basePadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBelly * 0.62, 0], [L.rBelly * 0.66, 0.022 * S],
        [L.rBelly * 0.54, 0.026 * S], [0, 0.012 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('sac_base_pad', basePadGeo, matChitin)));
    basePadGeo.dispose();

    const ductRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.82, L.bodyH + L.neckH - 0.016 * S],
        [L.rNeck * 1.28, L.bodyH + L.neckH - 0.008 * S],
        [L.rNeck * 1.24, L.bodyH + L.neckH + 0.010 * S],
        [L.rNeck * 0.80, L.bodyH + L.neckH + 0.006 * S]
    ], 14));
    animGroup.add(makeMesh('sac_duct_rim', ductRimGeo, matChitin));
    ductRimGeo.dispose();

    const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.78, L.bodyH + L.neckH * 0.42],
        [L.rNeck * 0.96, L.bodyH + L.neckH + 0.024 * S],
        [L.rNeck * 0.84, L.bodyH + L.neckH + 0.056 * S],
        [L.rNeck * 0.36, L.bodyH + L.neckH + 0.068 * S],
        [0, L.bodyH + L.neckH + 0.070 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('sac_duct_plug', plugGeo, matBone)));
    plugGeo.dispose();

    const leatherWrapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.94, L.bodyH + 0.004 * S],
        [L.rNeck * 1.30, L.bodyH + 0.010 * S],
        [L.rNeck * 1.24, L.bodyH + 0.026 * S],
        [L.rNeck * 1.32, L.bodyH + 0.042 * S],
        [L.rNeck * 1.26, L.bodyH + 0.056 * S],
        [L.rNeck * 0.94, L.bodyH + 0.060 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('sac_leather_wrap', leatherWrapGeo, matLeather)));
    leatherWrapGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = i * Math.PI * 0.5;
        const stud = makeMesh(`sac_collar_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rNeck * 1.28, L.bodyH + 0.032 * S, Math.sin(a) * L.rNeck * 1.28);
        animGroup.add(stud);
    }
    studGeo.dispose();

    const pustuleConfigs = [
        { id: 1, yFrac: 0.62, azDeg: 68, r: 0.024 * S, sx: 1.0, sy: 1.15, sz: 0.72 },
        { id: 2, yFrac: 0.44, azDeg: 112, r: 0.019 * S, sx: 1.05, sy: 0.95, sz: 0.70 },
        { id: 3, yFrac: 0.56, azDeg: -74, r: 0.022 * S, sx: 0.95, sy: 1.10, sz: 0.72 },
        { id: 4, yFrac: 0.36, azDeg: 162, r: 0.023 * S, sx: 1.08, sy: 0.96, sz: 0.74 },
        { id: 5, yFrac: 0.66, azDeg: -152, r: 0.018 * S, sx: 0.96, sy: 1.08, sz: 0.70 }
    ];
    for (const pc of pustuleConfigs) {
        const py = L.bodyH * pc.yFrac;
        const az = (pc.azDeg * Math.PI) / 180;
        const rad = evalOuterR(py) - 0.004 * S;
        const pGeo = makeSmoothBlob(pc.r, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.2, scaleX: pc.sx, scaleY: pc.sy, scaleZ: pc.sz, seed: 31 + pc.id * 17 });
        const pMesh = makeMesh(`sac_pustule_${pc.id}`, pGeo, matVenomCore, false);
        pMesh.position.set(Math.sin(az) * rad, py, Math.cos(az) * rad);
        pMesh.rotation.set((rand() - 0.5) * 0.10, az, (rand() - 0.5) * 0.10);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
        const y0 = L.bodyH * 0.80;
        const r0 = evalOuterR(y0) - 0.010 * S;
        const nodPts = [
            [sgn * r0, y0, -0.008 * S],
            [sgn * (r0 + 0.028 * S), y0 + 0.020 * S, -0.014 * S],
            [sgn * (r0 + 0.042 * S), y0 + 0.042 * S, -0.018 * S]
        ];
        const nodGeo = makeTaperedTube(nodPts, [0.020 * S, 0.015 * S, 0.009 * S], 8, 8);
        animGroup.add(makeMesh(`sac_side_nodule_${sideTag}`, nodGeo, matChitin));
        nodGeo.dispose();
    }

    const tiePts = [
        [0.008 * S, L.bodyH + 0.024 * S, -(L.rNeck * 1.18)],
        [0.016 * S, L.bodyH - 0.018 * S, -(evalOuterR(L.bodyH * 0.88) + 0.014 * S)],
        [0.022 * S, L.bodyH * 0.72, -(evalOuterR(L.bodyH * 0.72) + 0.016 * S)],
        [0.014 * S, L.bodyH * 0.56, -(evalOuterR(L.bodyH * 0.56) + 0.016 * S)]
    ];
    const tieGeo = makeTaperedTube(tiePts, [0.0085 * S, 0.007 * S, 0.0065 * S, 0.0055 * S], 10, 6, { profile: 'strap' });
    animGroup.add(makeMesh('sac_back_tie_cord', tieGeo, matLeather));
    tieGeo.dispose();

    const tieBeadGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    const tieBead = makeMesh('sac_back_tie_bead', tieBeadGeo, matBrass);
    tieBead.position.set(tiePts[3][0], tiePts[3][1], tiePts[3][2]);
    animGroup.add(tieBead);
    tieBeadGeo.dispose();

    if (hasChitinCradle) {
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const ribPts = [];
            for (let k = 0; k <= 7; k++) {
                const y = 0.016 * S + (k / 7) * (L.bodyH - 0.002 * S);
                const r = evalOuterR(y) + 0.008 * S;
                ribPts.push([c * r, y, s * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S, 0.0075 * S, 0.008 * S, 0.009 * S], 12, 6, { profile: 'strap' });
            animGroup.add(makeMesh(`sac_chitin_rib_${i + 1}`, ribGeo, matChitin));
            ribGeo.dispose();

            const clawPts = [];
            for (let k = 0; k <= 4; k++) {
                const y = 0.014 * S + (k / 4) * (L.bodyH * 0.38);
                const r = evalOuterR(y) + 0.014 * S + (k === 4 ? 0.008 * S : 0);
                clawPts.push([c * r, y, s * r]);
            }
            const clawGeo = makeTaperedTube(clawPts, [0.015 * S, 0.013 * S, 0.010 * S, 0.0065 * S, 0.0025 * S], 10, 6);
            animGroup.add(makeMesh(`sac_base_claw_${i + 1}`, clawGeo, matBone));
            clawGeo.dispose();
        }

        const tagCenterY = L.bodyH * 0.46;
        let maxTagR = 0;
        for (let k = 0; k <= 6; k++) {
            const sampleY = tagCenterY - L.tagH * 0.55 + (k / 6) * (L.tagH * 1.10);
            maxTagR = Math.max(maxTagR, evalOuterR(sampleY));
        }
        const tagZ = maxTagR + L.tagD * 0.5 + 0.014 * S;

        const tagRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 14);
        const tagRing = makeMesh('sac_tag_ring', tagRingGeo, matBrass);
        tagRing.position.set(0, L.bodyH + 0.028 * S, L.rNeck * 1.28);
        tagRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tagRing);
        tagRingGeo.dispose();

        const cordPts = [
            [0, L.bodyH + 0.020 * S, L.rNeck * 1.32],
            [0, L.bodyH * 0.88, evalOuterR(L.bodyH * 0.88) + 0.016 * S],
            [0, L.bodyH * 0.72, Math.max(evalOuterR(L.bodyH * 0.72) + 0.014 * S, tagZ - 0.006 * S)],
            [0, tagCenterY + L.tagH * 0.42, tagZ]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0042 * S, 10, 6);
        animGroup.add(makeMesh('sac_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW, L.tagH, L.tagD, 0.0035 * S, 2, 2.3));
        const tagMesh = markNamedPart(makeMesh('sac_specimen_tag', tagGeo, matTag));
        tagMesh.position.set(0, tagCenterY, tagZ);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('sac_specimen_decal', tagMesh, matTagDecal, [L.tagW * 0.86, L.tagH * 0.86], {
            face: '+z', surfaceOffset: 0.0035 * S, conformToSurface: 'auto'
        });

        const waxGeo = makeLatheProfile([
            [0, 0], [0.011 * S, 0], [0.012 * S, 0.004 * S], [0.009 * S, 0.006 * S], [0, 0.005 * S]
        ], 10);
        const waxSeal = makeMesh('sac_wax_stamp', waxGeo, matWax);
        waxSeal.position.set(L.tagW * 0.28, tagCenterY + L.tagH * 0.34, tagZ + L.tagD * 0.5 + 0.001 * S);
        waxSeal.rotation.x = Math.PI * 0.5;
        animGroup.add(waxSeal);
        waxGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_venom_sac_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}