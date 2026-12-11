// Asset: creature_venom_sac | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Stylized vinyl_chibi monster venom gland reagent with pulsing toxin pustules, vascular ribs, optional bone harvest cradle, and field hazard tag.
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
    affordances: ['collectible_pickup', 'alchemy_reagent'],
    sceneTags: ['venom', 'sac', 'monster_drop', 'alchemy', 'loot', 'pickup', 'organic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        venomType: { type: 'select', group: 'style', default: 'emerald_viper', options: ['emerald_viper', 'abyssal_violet', 'amber_scorpion'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sacFullness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.06 },
        hasBoneCradle: { type: 'boolean', group: 'structure', default: true },
        hasHazardTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Viper Venom Gland', values: { venomType: 'emerald_viper', accentColor: '', sacFullness: 1.0, hasBoneCradle: true, hasHazardTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Raw Sac', values: { venomType: 'amber_scorpion', accentColor: '', sacFullness: 0.82, hasBoneCradle: false, hasHazardTag: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Elder Alpha Sac', values: { venomType: 'abyssal_violet', accentColor: '', sacFullness: 1.22, hasBoneCradle: true, hasHazardTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Bioluminescent Toxin', values: { venomType: 'emerald_viper', accentColor: '#39FF14', sacFullness: 1.06, hasBoneCradle: true, hasHazardTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field-Harvested Pouch', values: { venomType: 'abyssal_violet', accentColor: '#E040FB', sacFullness: 0.94, hasBoneCradle: false, hasHazardTag: true, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alchemist_poison_vial', 'monster_fang_dagger', 'swamp_hydra_scale', 'toxic_spore_bomb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        wrapRibbonOnSurface, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const venomType = pick(options.venomType, ['emerald_viper', 'abyssal_violet', 'amber_scorpion'], 'emerald_viper');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sacFullness = clamp(options.sacFullness, 0.78, 1.24, 1.0);
    const hasBoneCradle = options.hasBoneCradle !== undefined ? Boolean(options.hasBoneCradle) : true;
    const hasHazardTag = options.hasHazardTag !== undefined ? Boolean(options.hasHazardTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ venomType, accentColor, sacFullness, hasBoneCradle, hasHazardTag, nightMode, scale: S });

    const rarityMap = { emerald_viper: 'rare', abyssal_violet: 'epic', amber_scorpion: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: rarityMap[venomType] || 'epic', hostRoleTrack: 'orc_monster'
    });

    const PALETTES = {
        emerald_viper: { membrane: '#2D5A4A', vein: '#1B3830', glow: '#4DF06A', bone: '#DDD2BC', leather: '#5A3A22', wax: '#B83344', brass: '#D4A24C' },
        abyssal_violet: { membrane: '#4A2F5E', vein: '#2A193B', glow: '#D45BFF', bone: '#CFC7BA', leather: '#4B3224', wax: '#D9465F', brass: '#C9A25B' },
        amber_scorpion: { membrane: '#6A3F2B', vein: '#3D2216', glow: '#FFB02E', bone: '#E2D4B7', leather: '#52341F', wax: '#A82E3A', brass: '#D8A84E' }
    };
    const pal = PALETTES[venomType] || PALETTES.emerald_viper;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        sacFullness,
        rBelly: 0.140 * S * sacFullness,
        bodyH: 0.270 * S,
        neckH: 0.092 * S,
        rNeck: 0.044 * S,
        baseH: 0.030 * S,
        hasBoneCradle,
        hasHazardTag
    });

    const matMembrane = makeMat('mat_sac_membrane', 'organic_skin', {
        color: pal.membrane, roughness: 0.46, metalness: 0.04,
        microKind: 'hide_wrinkle', aoMode: 'warm', weathering: roleProfile.weatheringPreset
    });
    const matVein = makeMat('mat_sac_vein', 'secondary_trim', {
        color: pal.vein, roughness: 0.58, metalness: 0.02,
        microKind: 'scales', aoMode: 'warm'
    });
    const matVenom = makeMat('mat_venom_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.32,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matBone = makeMat('mat_bone_cradle', 'stone_mineral', {
        color: pal.bone, roughness: 0.84, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_bind', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_clasp', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matParchment = makeMat('mat_tag_parchment', 'cloth_accent', {
        color: '#E8D9B8', roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matWax = makeMat('mat_wax_seal', 'primary_surface', {
        color: pal.wax, roughness: 0.36, metalness: 0.04
    });

    const matTagDecal = makeCanvasDecal('mat_toxin_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#4A311D';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.fillStyle = '#2B1B12';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.20);
        ctx.bezierCurveTo(w * 0.70, h * 0.44, w * 0.68, h * 0.60, w * 0.5, h * 0.62);
        ctx.bezierCurveTo(w * 0.32, h * 0.60, w * 0.30, h * 0.44, w * 0.5, h * 0.20);
        ctx.fill();
        ctx.fillStyle = '#E8D9B8';
        ctx.beginPath();
        ctx.arc(w * 0.44, h * 0.47, w * 0.045, 0, Math.PI * 2);
        ctx.arc(w * 0.56, h * 0.47, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A2018';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('TOXIN III', w * 0.5, h * 0.84, w - 52);
    }, { width: 256, height: 256, roughness: 0.72, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.venomType] || PALETTES.emerald_viper;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sac_membrane) matByName.mat_sac_membrane.color.set(p.membrane);
        if (matByName.mat_sac_vein) matByName.mat_sac_vein.color.set(p.vein);
        if (matByName.mat_bone_cradle) matByName.mat_bone_cradle.color.set(p.bone);
        if (matByName.mat_leather_bind) matByName.mat_leather_bind.color.set(p.leather);
        if (matByName.mat_brass_clasp) matByName.mat_brass_clasp.color.set(p.brass);
        if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.wax);
        if (matByName.mat_venom_glow) {
            matByName.mat_venom_glow.color.set(g);
            setDayEmissive(matByName.mat_venom_glow, g, 0.32);
            setNightEmissive(matByName.mat_venom_glow, g, 1.35);
        }
    });

    const evalOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.baseH) / L.bodyH));
        const swell = Math.sin(Math.pow(u, 0.76) * Math.PI);
        const rBase = L.rBelly * 0.54;
        const rEnd = L.rNeck;
        return rBase * (1 - u) + rEnd * u + (L.rBelly - rBase * 0.58 - rEnd * 0.42) * swell;
    };

    const sacPairs = [[0, L.baseH * 0.65]];
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const y = L.baseH + u * L.bodyH;
        sacPairs.push([evalOuterR(y), y]);
    }
    sacPairs.push([L.rNeck * 0.86, L.baseH + L.bodyH + L.neckH * 0.42]);
    sacPairs.push([L.rNeck * 1.12, L.baseH + L.bodyH + L.neckH * 0.82]);
    sacPairs.push([L.rNeck * 0.94, L.baseH + L.bodyH + L.neckH]);
    sacPairs.push([0, L.baseH + L.bodyH + L.neckH * 0.88]);

    const sacGeo = makeLatheProfile(sacPairs, 20);
    animGroup.add(markNamedPart(makeMesh('venom_sac_body', sacGeo, matMembrane)));
    sacGeo.dispose();

    const subLobeGeo = makeSmoothBlob(0.064 * S * sacFullness, { wSeg: 12, hSeg: 10, amp: 0.14, freq: 2.2, scaleX: 1.05, scaleY: 1.18, scaleZ: 0.92, seed: 17 });
    const subLobe = markNamedPart(makeMesh('venom_sac_sub_lobe', subLobeGeo, matMembrane));
    const subAng = Math.PI * 0.80;
    const subY = L.baseH + L.bodyH * 0.36;
    const rSub = evalOuterR(subY) * 0.74;
    subLobe.position.set(Math.sin(subAng) * rSub, subY, Math.cos(subAng) * rSub);
    subLobe.rotation.set(0.18, subAng, -0.14);
    animGroup.add(subLobe);
    subLobeGeo.dispose();

    const baseRingMat = hasBoneCradle ? matBone : matLeather;
    const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBelly * 0.66, 0], [L.rBelly * 0.72, L.baseH * 0.55],
        [L.rBelly * 0.64, L.baseH * 1.28], [L.rBelly * 0.48, L.baseH * 1.15], [0, L.baseH * 0.72]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('venom_sac_base_ring', baseRingGeo, baseRingMat)));
    baseRingGeo.dispose();

    const neckTopY = L.baseH + L.bodyH + L.neckH;
    const ductLipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.62, neckTopY - 0.014 * S], [L.rNeck * 1.24, neckTopY - 0.008 * S],
        [L.rNeck * 1.20, neckTopY + 0.010 * S], [L.rNeck * 0.68, neckTopY + 0.006 * S],
        [L.rNeck * 0.62, neckTopY - 0.014 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('venom_sac_duct_lip', ductLipGeo, matVein)));
    ductLipGeo.dispose();

    const cinchY0 = L.baseH + L.bodyH + 0.008 * S;
    const cinchY1 = L.baseH + L.bodyH + L.neckH * 0.56;
    const cinchGeo = wrapRibbonOnSurface(L.rNeck * 1.04, cinchY0, cinchY1, {
        turns: 2.6, samples: 34, thickness: 0.010 * S, width: 0.014 * S, embed: 0.003 * S, profile: 'strap'
    });
    animGroup.add(markNamedPart(makeMesh('venom_sac_cinch_cord', cinchGeo, matLeather)));
    cinchGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.038 * S, 0.022 * S, 0.005 * S, 2, 2.3));
    const clasp = markNamedPart(makeMesh('venom_sac_cinch_clasp', claspGeo, matBrass));
    clasp.position.set(0, (cinchY0 + cinchY1) * 0.5, L.rNeck * 1.06);
    animGroup.add(clasp);
    claspGeo.dispose();

    for (const [ti, sx, dz] of [[1, 0.016, -0.024], [2, -0.018, -0.028]]) {
        const tailPts = [
            [sx * 0.5 * S, cinchY0 + 0.014 * S, -L.rNeck * 0.96],
            [sx * 1.5 * S, cinchY0 - 0.018 * S, -L.rNeck * 1.28 + dz * S],
            [sx * 2.2 * S, cinchY0 - 0.062 * S, -L.rNeck * 1.44 + dz * 1.4 * S]
        ];
        const tailGeo = makeTaperedTube(tailPts, [0.008 * S, 0.006 * S, 0.003 * S], 8, 6, { profile: 'strap' });
        animGroup.add(makeMesh(`venom_sac_knot_tail_${ti}`, tailGeo, matLeather));
        tailGeo.dispose();
    }

    for (let i = 0; i < 6; i++) {
        const ang = ((i * 60 + 30) * Math.PI) / 180;
        const sa = Math.sin(ang), ca = Math.cos(ang);
        const veinPts = [];
        for (let k = 0; k <= 7; k++) {
            const u = k / 7;
            const y = L.baseH + u * (L.bodyH + 0.012 * S);
            const r = evalOuterR(Math.min(y, L.baseH + L.bodyH)) + 0.002 * S;
            const sway = Math.sin(u * Math.PI * 2 + i) * 0.005 * S;
            veinPts.push([sa * r + ca * sway, y, ca * r - sa * sway]);
        }
        const veinGeo = makeTaperedTube(veinPts, [0.010 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'round' });
        animGroup.add(makeMesh(`venom_sac_vein_${i + 1}`, veinGeo, matVein));
        veinGeo.dispose();
    }

    const pustuleSpecs = [
        [1, 18, 0.42, 0.026],
        [2, -26, 0.56, 0.022],
        [3, 72, 0.48, 0.024],
        [4, -84, 0.36, 0.025],
        [5, 132, 0.60, 0.020],
        [6, -148, 0.46, 0.023]
    ];
    for (const [pi, azDeg, yFrac, rad] of pustuleSpecs) {
        const az = (azDeg * Math.PI) / 180;
        const py = L.baseH + L.bodyH * yFrac;
        const rSurf = evalOuterR(py);
        const rPust = rad * S;
        const pGeo = makeSmoothBlob(rPust, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.4, scaleX: 1.0, scaleY: 1.12, scaleZ: 0.85, seed: 30 + pi });
        const pMesh = makeMesh(`venom_sac_pustule_${pi}`, pGeo, matVenom, false);
        const rCenter = rSurf - rPust * 0.28;
        pMesh.position.set(Math.sin(az) * rCenter, py, Math.cos(az) * rCenter);
        pMesh.rotation.set((rand() - 0.5) * 0.14, az, (rand() - 0.5) * 0.14);
        animGroup.add(pMesh);
        pGeo.dispose();
    }

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, neckTopY + 0.018 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-180, 180] }, idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const dropletGeo = makeLatheProfile([
        [0, -0.024 * S], [L.rNeck * 0.62, -0.014 * S], [L.rNeck * 0.72, 0.008 * S],
        [L.rNeck * 0.44, 0.032 * S], [L.rNeck * 0.16, 0.052 * S], [0, 0.060 * S]
    ], 14);
    corePivot.add(markNamedPart(makeMesh('venom_sac_crown_droplet', dropletGeo, matVenom, false)));
    dropletGeo.dispose();

    if (hasBoneCradle) {
        const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck * 1.02, L.baseH + L.bodyH - 0.008 * S],
            [L.rNeck * 1.38, L.baseH + L.bodyH - 0.002 * S],
            [L.rNeck * 1.38, L.baseH + L.bodyH + 0.016 * S],
            [L.rNeck * 1.02, L.baseH + L.bodyH + 0.020 * S]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('venom_cradle_collar', collarRingGeo, matBone)));
        collarRingGeo.dispose();

        const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const sa = Math.sin(ang), ca = Math.cos(ang);
            const ribPts = [];
            for (let k = 0; k <= 7; k++) {
                const u = k / 7;
                const y = L.baseH * 0.65 + u * (L.bodyH + 0.018 * S);
                const r = evalOuterR(Math.min(y, L.baseH + L.bodyH)) + 0.014 * S;
                ribPts.push([sa * r, y, ca * r]);
            }
            const ribGeo = makeTaperedTube(ribPts, [0.013 * S, 0.010 * S, 0.009 * S], 12, 6, { profile: 'd_trim' });
            animGroup.add(makeMesh(`venom_cradle_rib_${i + 1}`, ribGeo, matBone));
            ribGeo.dispose();

            const clawPts = [
                [sa * (L.rBelly * 0.66), L.baseH * 0.45, ca * (L.rBelly * 0.66)],
                [sa * (L.rBelly * 0.86), L.baseH * 0.90, ca * (L.rBelly * 0.86)],
                [sa * (L.rBelly * 0.82), L.baseH * 1.85, ca * (L.rBelly * 0.82)]
            ];
            const clawGeo = makeTaperedTube(clawPts, [0.015 * S, 0.011 * S, 0.004 * S], 8, 6, { profile: 'round' });
            animGroup.add(makeMesh(`venom_cradle_claw_${i + 1}`, clawGeo, matBone));
            clawGeo.dispose();

            const rivet = makeMesh(`venom_cradle_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(sa * L.rNeck * 1.36, L.baseH + L.bodyH + 0.007 * S, ca * L.rNeck * 1.36);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();
    }

    if (hasHazardTag) {
        const tagW = 0.072 * S;
        const tagH = 0.088 * S;
        const tagD = 0.010 * S;
        const tagY = L.baseH + L.bodyH * 0.54;
        const rTag = L.rBelly + 0.024 * S;

        const cordPts = [
            [0, cinchY0 + 0.012 * S, L.rNeck * 1.06],
            [0, L.baseH + L.bodyH * 0.88, rTag * 0.82],
            [0, tagY + tagH * 0.46, rTag]
        ];
        const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('venom_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, tagD, 0.004 * S, 2, 2.4));
        const tagMesh = markNamedPart(makeMesh('venom_hazard_tag', tagGeo, matParchment));
        tagMesh.position.set(0, tagY, rTag);
        tagMesh.rotation.set(-0.08, 0, 0.04);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('venom_tag_emblem', tagMesh, matTagDecal, [tagW * 0.88, tagH * 0.86], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const waxGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.016 * S, 0.005 * S], [0.012 * S, 0.009 * S], [0, 0.009 * S]
        ], 10);
        const wax = makeMesh('venom_tag_wax_seal', waxGeo, matWax);
        wax.position.set(tagW * 0.24, tagY + tagH * 0.34, rTag + tagD * 0.5 + 0.001 * S);
        wax.rotation.x = Math.PI * 0.5 - 0.08;
        animGroup.add(wax);
        waxGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.baseH + L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_venom_sac_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}