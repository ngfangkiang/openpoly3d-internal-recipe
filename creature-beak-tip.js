// Asset: creature_beak_tip | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted hooked raptor/griffin beak tip trophy pickup with keratin growth rings, carved oak plinth cradle, hunter bounty tag, and arcane essence core.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'creature_beak_tip',
    name: 'Creature Beak Tip',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_material', 'monster_trophy'],
    sceneTags: ['beak', 'creature', 'trophy', 'loot', 'pickup', 'crafting', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['common', 'rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beakCurvature: { type: 'number', group: 'proportion', default: 1.0, min: 0.65, max: 1.35, step: 0.05 },
        hasHunterRigging: { type: 'boolean', group: 'structure', default: true },
        hasEssenceCore: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Wyvern Hunter Trophy',
            values: { rarity: 'epic', accentColor: '', beakCurvature: 1.0, hasHunterRigging: true, hasEssenceCore: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Raw Harvested Beak',
            values: { rarity: 'common', accentColor: '', beakCurvature: 0.75, hasHunterRigging: false, hasEssenceCore: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Apex Phoenix Relic',
            values: { rarity: 'legendary', accentColor: '', beakCurvature: 1.30, hasHunterRigging: true, hasEssenceCore: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Arcane Beak',
            values: { rarity: 'epic', accentColor: '#00E5FF', beakCurvature: 1.05, hasHunterRigging: true, hasEssenceCore: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Azure Roc Essence',
            values: { rarity: 'rare', accentColor: '#FF9E2C', beakCurvature: 1.20, hasHunterRigging: false, hasEssenceCore: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['monster_claw_relic', 'wyvern_fang_charm', 'alchemist_specimen_jar', 'hunter_bounty_satchel'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        mountPivotAtLocal, makeRoundedBox, makeLatheProfile, makeLoftSurface,
        makeTaperedTube, makeSmoothBlob, makeFeatherGeo, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['common', 'rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beakCurvature = clamp(options.beakCurvature, 0.65, 1.35, 1.0);
    const hasHunterRigging = options.hasHunterRigging !== undefined ? Boolean(options.hasHunterRigging) : true;
    const hasEssenceCore = options.hasEssenceCore !== undefined ? Boolean(options.hasEssenceCore) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, beakCurvature, hasHunterRigging, hasEssenceCore, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        common: { beak: '#DFC7A0', ridge: '#9C7B52', metal: '#6E7782', leather: '#6B4426', feather: '#8F6A4A', essence: '#4CC9F0', wax: '#B83B44' },
        rare: { beak: '#C9D8E6', ridge: '#4F6E8C', metal: '#B0BDC9', leather: '#523828', feather: '#2F6FD6', essence: '#00E5FF', wax: '#2F6FD6' },
        epic: { beak: '#463E4E', ridge: '#D4A24C', metal: '#D4A24C', leather: '#5A3A22', feather: '#C93B4B', essence: '#A855F7', wax: '#C93B4B' },
        legendary: { beak: '#F0CF7A', ridge: '#C8522E', metal: '#E6B84C', leather: '#4B2A1C', feather: '#E85D2A', essence: '#FF3B6B', wax: '#C93B4B' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const essenceHex = resolveHex(accentColor, pal.essence);

    const L = strictLayout({
        S,
        beakCurvature,
        plinthW: 0.24 * S,
        plinthH: 0.040 * S,
        plinthD: 0.29 * S,
        zStart: -0.135 * S,
        beakLen: 0.365 * S,
        beakBaseY: 0.138 * S,
        rBaseX: 0.072 * S,
        rBaseY: 0.086 * S,
        cradleZ: -0.055 * S,
        collarU: 0.22,
        rGem: 0.028 * S
    });

    const matKeratin = makeMat('mat_beak_keratin', 'organic_skin', {
        color: pal.beak, roughness: 0.44, metalness: 0.04, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matRidge = makeMat('mat_beak_ridge', 'secondary_trim', {
        color: pal.ridge, roughness: 0.34, metalness: 0.10, microKind: 'horn_bone'
    });
    const matMarrow = makeMat('mat_beak_marrow', 'stone_mineral', {
        color: '#E5D8C0', roughness: 0.88, metalness: 0.0, microKind: 'horn_bone'
    });
    const matPlinth = makeMat('mat_beak_plinth', 'wood_natural', {
        color: '#6E4726', roughness: 0.82, metalness: 0.02, weathering: roleProfile.weatheringPreset
    });
    const matLeather = makeMat('mat_beak_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.76, metalness: 0.02, microKind: 'leather'
    });
    const matMetal = makeMat('mat_beak_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matFeather = makeMat('mat_beak_feather', 'cloth_accent', {
        color: pal.feather, roughness: 0.64, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matParchment = makeMat('mat_beak_parchment', 'primary_surface', {
        color: '#F2E5C9', roughness: 0.86, metalness: 0.0
    });
    const matWax = makeMat('mat_beak_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.34, metalness: 0.04
    });
    const matEssence = makeMat('mat_beak_essence', 'emissive_core', {
        color: essenceHex, roughness: 0.12, metalness: 0.12,
        emissive: essenceHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: essenceHex, dayEmissiveIntensity: 0.35,
        nightEmissive: essenceHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_beak_tag_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = 8;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#B8893E';
        ctx.lineWidth = 3;
        ctx.strokeRect(28, 28, w - 56, h - 56);
        ctx.fillStyle = '#4A2E1B';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.18);
        ctx.lineTo(w * 0.68, h * 0.44);
        ctx.lineTo(w * 0.5, h * 0.54);
        ctx.lineTo(w * 0.32, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#3B2314';
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('APEX', w * 0.5, h * 0.72, w - 64);
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('TROPHY', w * 0.5, h * 0.85, w - 64);
    }, { width: 256, height: 320, roughness: 0.82, transparent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const g = rHex(applied.accentColor, p.essence);
        if (matByName.mat_beak_keratin) matByName.mat_beak_keratin.color.set(p.beak);
        if (matByName.mat_beak_ridge) matByName.mat_beak_ridge.color.set(p.ridge);
        if (matByName.mat_beak_metal) matByName.mat_beak_metal.color.set(p.metal);
        if (matByName.mat_beak_leather) matByName.mat_beak_leather.color.set(p.leather);
        if (matByName.mat_beak_feather) matByName.mat_beak_feather.color.set(p.feather);
        if (matByName.mat_beak_wax) matByName.mat_beak_wax.color.set(p.wax);
        if (matByName.mat_beak_essence) {
            matByName.mat_beak_essence.color.set(g);
            setDayEmissive(matByName.mat_beak_essence, g, 0.35);
            setNightEmissive(matByName.mat_beak_essence, g, 1.45);
        }
    });

    // Analytical beak spine and cross-section evaluators
    const evalBeakSpine = (u) => {
        const z = L.zStart + u * L.beakLen;
        const arch = Math.sin(u * Math.PI * 0.82) * (0.092 * S * L.beakCurvature);
        const hook = Math.pow(u, 2.55) * (0.112 * S * L.beakCurvature);
        const y = L.beakBaseY + arch - hook;
        return [0, y, z];
    };

    const evalBeakRadii = (u) => {
        const rx = L.rBaseX * Math.pow(1 - u * 0.92, 0.80);
        const ry = L.rBaseY * Math.pow(1 - u * 0.91, 0.74);
        return { rx, ry };
    };

    const evalProfileUnit = (ang) => {
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        let px = c;
        let py = s;
        if (s > 0) {
            px *= 1.0 - 0.24 * Math.pow(s, 1.6);
            py = s * 1.10;
        } else {
            px *= 1.0 + 0.06 * Math.abs(s);
            py = s * 0.72 + 0.08 * Math.pow(Math.abs(c), 2.0);
        }
        return [px, py];
    };

    const evalBeakSurface = (u, ang, offset = 0) => {
        const [cx, cy, cz] = evalBeakSpine(u);
        const { rx, ry } = evalBeakRadii(u);
        const [ux, uy] = evalProfileUnit(ang);
        const nx = ux / Math.max(0.001, Math.hypot(ux, uy));
        const ny = uy / Math.max(0.001, Math.hypot(ux, uy));
        return [cx + ux * rx + nx * offset, cy + uy * ry + ny * offset, cz];
    };

    // 1. Primary Massing: Lofted Hooked Raptor Beak Tip
    const profilePts = [];
    const profileSegs = 18;
    for (let i = 0; i < profileSegs; i++) {
        const a = (i / profileSegs) * Math.PI * 2;
        profilePts.push(evalProfileUnit(a));
    }

    const loftPath = [];
    const loftStations = [];
    const stationCount = 12;
    for (let i = 0; i <= stationCount; i++) {
        const u = i / stationCount;
        loftPath.push(evalBeakSpine(u));
        const { rx, ry } = evalBeakRadii(u);
        loftStations.push({ t: u, profile: profilePts, scaleX: rx, scaleY: ry });
    }

    const beakGeo = bakeConvexEdgeHighlight(makeLoftSurface(loftPath, loftStations, {
        tubularSeg: 22, radialSeg: profileSegs, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    }), 0.14);
    const beakMesh = markNamedPart(makeMesh('beak_upper_sheath', beakGeo, matKeratin));
    animGroup.add(beakMesh);
    beakGeo.dispose();

    // Dorsal Culmen Ridge (sharp spine running along top of beak)
    const culmenPts = [];
    const culmenRadii = [];
    for (let i = 0; i <= 10; i++) {
        const u = 0.02 + (i / 10) * 0.94;
        culmenPts.push(evalBeakSurface(u, Math.PI * 0.5, 0.001 * S));
        culmenRadii.push((0.014 - u * 0.010) * S);
    }
    const culmenGeo = bakeConvexEdgeHighlight(makeTaperedTube(culmenPts, culmenRadii, 16, 6, {
        profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.35
    }));
    animGroup.add(markNamedPart(makeMesh('beak_culmen_ridge', culmenGeo, matRidge)));
    culmenGeo.dispose();

    // Paired Lower Tomia Cutting-Edge Ridges
    for (const [tag, ang] of [['l', -Math.PI * 0.24], ['r', -Math.PI * 0.76]]) {
        const edgePts = [];
        const edgeRadii = [];
        for (let i = 0; i <= 8; i++) {
            const u = 0.04 + (i / 8) * 0.88;
            edgePts.push(evalBeakSurface(u, ang, -0.002 * S));
            edgeRadii.push((0.011 - u * 0.007) * S);
        }
        const edgeGeo = makeTaperedTube(edgePts, edgeRadii, 12, 6, { profile: 'round' });
        animGroup.add(makeMesh(`beak_lower_tomia_${tag}`, edgeGeo, matRidge));
        edgeGeo.dispose();
    }

    // 3 Keratin Growth Rings conforming around the beak body
    for (const [idx, uRing] of [[1, 0.36], [2, 0.54], [3, 0.71]]) {
        const ringPts = [];
        for (let i = 0; i < 16; i++) {
            const a = (i / 16) * Math.PI * 2;
            const skewU = uRing - Math.sin(a) * 0.035;
            ringPts.push(evalBeakSurface(skewU, a, 0.0015 * S));
        }
        const ringGeo = makeTaperedTube(ringPts, (0.0058 - idx * 0.0008) * S, 18, 6, { closed: true, profile: 'round' });
        animGroup.add(makeMesh(`beak_growth_ring_${idx}`, ringGeo, matRidge));
        ringGeo.dispose();
    }

    // Paired Sculpted Nostril Brow Ridges near base
    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
        const nAng = sgn > 0 ? Math.PI * 0.22 : Math.PI * 0.78;
        const nPts = [
            evalBeakSurface(0.08, nAng, 0.003 * S),
            evalBeakSurface(0.15, nAng + sgn * 0.04, 0.005 * S),
            evalBeakSurface(0.22, nAng, 0.002 * S)
        ];
        const nGeo = makeTaperedTube(nPts, [0.005 * S, 0.008 * S, 0.004 * S], 8, 6, { profile: 'd_trim' });
        animGroup.add(makeMesh(`beak_nostril_ridge_${tag}`, nGeo, matRidge));
        nGeo.dispose();
    }

    // Back-3/4 Detail: Severed Base Keratin Rim & Porous Bone Marrow Core
    const baseSpine = evalBeakSpine(0);
    const fracturePts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        const jag = (Math.sin(a * 5.0) * 0.004 + Math.cos(a * 3.0) * 0.003) * S;
        const p = evalBeakSurface(0.015, a, 0.003 * S);
        fracturePts.push([p[0], p[1], p[2] - 0.005 * S + jag]);
    }
    const fractureGeo = makeTaperedTube(fracturePts, 0.011 * S, 16, 6, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('beak_fracture_rim', fractureGeo, matRidge)));
    fractureGeo.dispose();

    const marrowGeo = makeSmoothBlob(L.rBaseX * 0.78, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.4, scaleX: 0.92, scaleY: 1.02, scaleZ: 0.42, seed: 41
    });
    const marrowMesh = markNamedPart(makeMesh('beak_marrow_core', marrowGeo, matMarrow));
    marrowMesh.position.set(0, baseSpine[1] + 0.004 * S, baseSpine[2] + 0.004 * S);
    animGroup.add(marrowMesh);
    marrowGeo.dispose();

    const marrowPlateGeo = makeLatheProfile([
        [0, 0], [L.rBaseX * 0.42, 0], [L.rBaseX * 0.36, 0.016 * S], [0, 0.018 * S]
    ], 12);
    const marrowPlate = makeMesh('beak_marrow_cap', marrowPlateGeo, matRidge);
    marrowPlate.rotation.x = -Math.PI * 0.5;
    marrowPlate.position.set(0, baseSpine[1] + 0.004 * S, baseSpine[2] - 0.010 * S);
    animGroup.add(marrowPlate);
    marrowPlateGeo.dispose();

    // 2. Secondary Massing: Carved Trophy Plinth & Leather Support Cradle (Floor-grounded y = 0)
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.4, 0.92));
    const plinthMesh = markNamedPart(makeMesh('beak_plinth_base', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.plinthH * 0.5, -0.025 * S);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, 0.012 * S, L.plinthD * 0.86, 0.005 * S, 1, 2.3));
    const plinthTrim = makeMesh('beak_plinth_trim', plinthTrimGeo, matMetal);
    plinthTrim.position.set(0, L.plinthH + 0.002 * S, -0.025 * S);
    animGroup.add(plinthTrim);
    plinthTrimGeo.dispose();

    // Sculpted Leather-Padded U-Cradle bridging Plinth to Beak Underside
    const cradleU = 0.22;
    const cradleBot = evalBeakSurface(cradleU, -Math.PI * 0.5, 0.0);
    const cradleStemH = Math.max(0.03 * S, cradleBot[1] - L.plinthH + 0.018 * S);
    const cradleStemGeo = makeRoundedBox(0.068 * S, cradleStemH, 0.062 * S, 0.010 * S, 2, 2.3, 0.86);
    const cradleStem = markNamedPart(makeMesh('beak_cradle_saddle', cradleStemGeo, matLeather));
    cradleStem.position.set(0, L.plinthH + cradleStemH * 0.5 - 0.006 * S, cradleBot[2]);
    animGroup.add(cradleStem);
    cradleStemGeo.dispose();

    // U-shaped cheek cradles hugging lower beak flanks
    const cradleArcPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = -Math.PI * 0.92 + (i / 10) * (Math.PI * 0.84);
        cradleArcPts.push(evalBeakSurface(cradleU, a, 0.006 * S));
    }
    const cradleArcGeo = bakeConvexEdgeHighlight(makeTaperedTube(cradleArcPts, 0.013 * S, 14, 6, { profile: 'strap', aspect: 1.8 }));
    animGroup.add(makeMesh('beak_cradle_yoke', cradleArcGeo, matMetal));
    cradleArcGeo.dispose();

    // 4 Plinth Corner Rivets
    const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    const rivetOffsets = [
        [L.plinthW * 0.34, L.plinthD * 0.34],
        [-L.plinthW * 0.34, L.plinthD * 0.34],
        [L.plinthW * 0.34, -L.plinthD * 0.34],
        [-L.plinthW * 0.34, -L.plinthD * 0.34]
    ];
    for (let i = 0; i < rivetOffsets.length; i++) {
        const [rxPos, rzPos] = rivetOffsets[i];
        const riv = makeMesh(`beak_plinth_rivet_${i + 1}`, rivetGeo, matMetal);
        riv.position.set(rxPos, L.plinthH + 0.008 * S, -0.025 * S + rzPos);
        animGroup.add(riv);
    }

    // 3. Optional Structure: Hunter Rigging (Brass Clamp Band, Leather Straps, Bounty Tag + Decal, Tucked Feathers)
    if (hasHunterRigging) {
        const collarPts = [];
        for (let i = 0; i < 18; i++) {
            const a = (i / 18) * Math.PI * 2;
            collarPts.push(evalBeakSurface(L.collarU, a, 0.0055 * S));
        }
        const collarGeo = bakeConvexEdgeHighlight(makeTaperedTube(collarPts, 0.012 * S, 20, 6, {
            closed: true, profile: 'strap', aspect: 1.9
        }));
        animGroup.add(markNamedPart(makeMesh('beak_brass_collar', collarGeo, matMetal)));
        collarGeo.dispose();

        // Crossed Leather Straps behind and ahead of brass collar
        for (const [idx, uStrap, tilt] of [[1, 0.14, 0.04], [2, 0.30, -0.035]]) {
            const strapPts = [];
            for (let i = 0; i < 16; i++) {
                const a = (i / 16) * Math.PI * 2;
                strapPts.push(evalBeakSurface(uStrap + Math.cos(a) * tilt, a, 0.004 * S));
            }
            const strapGeo = makeTaperedTube(strapPts, 0.0085 * S, 16, 6, { closed: true, profile: 'strap', aspect: 1.6 });
            animGroup.add(makeMesh(`beak_leather_strap_${idx}`, strapGeo, matLeather));
            strapGeo.dispose();
        }

        // 4 Collar Brass Studs
        for (const [idx, ang] of [[1, Math.PI * 0.15], [2, Math.PI * 0.85], [3, -Math.PI * 0.18], [4, -Math.PI * 0.82]]) {
            const p = evalBeakSurface(L.collarU, ang, 0.013 * S);
            const stud = makeMesh(`beak_collar_stud_${idx}`, rivetGeo, matMetal);
            stud.position.set(p[0], p[1], p[2]);
            animGroup.add(stud);
        }

        // Asymmetric +X Bounty Tag resting cleanly beside the collar & plinth
        const tagAnchor = evalBeakSurface(L.collarU, -Math.PI * 0.06, 0.015 * S);
        const tagGroup = makeGroup('beak_bounty_tag_group');
        tagGroup.position.set(tagAnchor[0] + 0.022 * S, Math.max(0.062 * S, tagAnchor[1] - 0.056 * S), tagAnchor[2] + 0.014 * S);
        tagGroup.rotation.set(-0.18, 0.42, -0.14);
        animGroup.add(tagGroup);

        const tagGeo = makeRoundedBox(0.062 * S, 0.082 * S, 0.009 * S, 0.003 * S, 2, 2.3);
        const tagMesh = markNamedPart(makeMesh('beak_bounty_tag', tagGeo, matParchment));
        tagGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('beak_tag_decal', tagMesh, matTagDecal, [0.050 * S, 0.068 * S], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: tagGroup
        });

        const sealGeo = makeLatheProfile([
            [0, 0], [0.013 * S, 0], [0.014 * S, 0.006 * S], [0.010 * S, 0.009 * S], [0, 0.009 * S]
        ], 12);
        const sealMesh = makeMesh('beak_tag_wax_seal', sealGeo, matWax);
        sealMesh.rotation.x = Math.PI * 0.5;
        sealMesh.position.set(0.014 * S, -0.024 * S, 0.005 * S);
        tagGroup.add(sealMesh);
        sealGeo.dispose();

        const cordGeo = makeTaperedTube([
            tagAnchor,
            [tagAnchor[0] + 0.014 * S, tagAnchor[1] - 0.010 * S, tagAnchor[2] + 0.008 * S],
            [tagGroup.position.x, tagGroup.position.y + 0.036 * S, tagGroup.position.z]
        ], 0.0035 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh('beak_tag_cord', cordGeo, matLeather));
        cordGeo.dispose();

        // Asymmetric -X Tucked Trophy Feathers (3 fanned feathers via makeFeatherGeo)
        const featherBase = evalBeakSurface(0.16, Math.PI * 0.86, 0.005 * S);
        for (let i = 0; i < 3; i++) {
            const fLen = (0.125 - i * 0.016) * S;
            const fGeo = makeFeatherGeo(fLen, 0.024 * S, 0.0045 * S, {
                segL: 5, ringPts: 6, droop: 0.014 * S, side: 'r', style: 'avian_organic'
            });
            const fMesh = makeMesh(`beak_trophy_feather_${i + 1}`, fGeo, matFeather);
            fMesh.position.set(featherBase[0] - 0.004 * S, featherBase[1] + (i - 1) * 0.009 * S, featherBase[2] + 0.004 * S);
            fMesh.rotation.set(0.24 - i * 0.14, Math.PI + 0.42 + i * 0.16 + (rand() - 0.5) * 0.05, 0.20 + i * 0.12);
            animGroup.add(fMesh);
            fGeo.dispose();
        }
    }

    rivetGeo.dispose();

    // 4. Optional Structure: Arcane Monster-Essence Core under `core_pivot`
    if (hasEssenceCore) {
        const crownPt = evalBeakSurface(L.collarU, Math.PI * 0.5, 0.012 * S);
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rGem * 1.15, 0], [L.rGem * 1.28, 0.016 * S], [L.rGem * 0.92, 0.022 * S], [0, 0.014 * S]
        ], 10));
        const bezelMesh = markNamedPart(makeMesh('beak_essence_bezel', bezelGeo, matMetal));
        bezelMesh.position.set(0, crownPt[1] - 0.006 * S, crownPt[2]);
        animGroup.add(bezelMesh);
        bezelGeo.dispose();

        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, crownPt[1] + L.rGem * 1.05, crownPt[2]], {
            role: 'energy_core',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['y'],
            idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.007 * S, bobHz: 0.95 }
        });

        const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
        gemRaw.scale(0.82, 1.32, 0.82);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw), 0.18);
        const gemMesh = markNamedPart(makeMesh('beak_essence_crystal', gemGeo, matEssence));
        gemMesh.userData.allowFloat = true;
        corePivot.add(gemMesh);
        gemGeo.dispose();

        // Localized glowing rune inlays along the beak flanks (<= 10% emissive surface rule)
        for (const [tag, ang] of [['l', Math.PI * 0.08], ['r', Math.PI * 0.92]]) {
            const runePts = [
                evalBeakSurface(0.42, ang, 0.002 * S),
                evalBeakSurface(0.50, ang + (tag === 'l' ? 0.06 : -0.06), 0.002 * S),
                evalBeakSurface(0.58, ang, 0.002 * S)
            ];
            const runeGeo = makeTaperedTube(runePts, [0.0032 * S, 0.0044 * S, 0.0030 * S], 8, 5, { profile: 'round' });
            animGroup.add(makeMesh(`beak_rune_inlay_${tag}`, runeGeo, matEssence, false));
            runeGeo.dispose();
        }
    }

    // 5. Standard Pickup Socket & Analytical Physics Collider
    addSocket('pickup_center', animGroup, [0, L.beakBaseY + 0.03 * S, 0.01 * S], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_beak_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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