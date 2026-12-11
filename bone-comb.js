// Asset: bone_comb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center
// Composite arched carved bone comb with riveted plates, ring-and-dot relief, inlay core & leather charm cord.

export const meta = {
    id: 'bone_comb',
    name: 'Carved Bone Comb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'historical_relic', 'grooming_tool'],
    sceneTags: ['bone', 'comb', 'relic', 'nordic', 'antler', 'carved', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        boneFinish: { type: 'select', group: 'style', default: 'aged_ivory', options: ['aged_ivory', 'smoked_antler', 'bleached_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toothCount: { type: 'number', group: 'structure', default: 11, min: 7, max: 15, step: 2 },
        hasCharmCord: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Ivory Comb', values: { boneFinish: 'aged_ivory', accentColor: '', toothCount: 11, hasCharmCord: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Bone Comb', values: { boneFinish: 'bleached_relic', accentColor: '', toothCount: 7, hasCharmCord: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Chieftain Antler Comb', values: { boneFinish: 'smoked_antler', accentColor: '#FF9E2C', toothCount: 15, hasCharmCord: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Runic Amber Glow', values: { boneFinish: 'smoked_antler', accentColor: '#00E5FF', toothCount: 13, hasCharmCord: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Ceremonial Bare Comb', values: { boneFinish: 'aged_ivory', accentColor: '#FF3B6B', toothCount: 9, hasCharmCord: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['carved_bone_hairpin', 'nordic_amber_amulet', 'antler_drinking_horn', 'leather_grooming_pouch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, mountPivotAtLocal,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
        makeLatheProfile, makeTaperedTube, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const boneFinish = pick(options.boneFinish, ['aged_ivory', 'smoked_antler', 'bleached_relic'], 'aged_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const toothCountRaw = clampInt(options.toothCount, 7, 15, 11);
    const toothCount = toothCountRaw % 2 === 0 ? toothCountRaw + 1 : toothCountRaw;
    const hasCharmCord = options.hasCharmCord !== undefined ? Boolean(options.hasCharmCord) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ boneFinish, accentColor, toothCount, hasCharmCord, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: 'rare'
    });

    const PALETTES = {
        aged_ivory: { bone: '#E8DCC4', carved: '#C9B38E', leather: '#5A3A22', bronze: '#C99748', gem: '#FF9E2C' },
        smoked_antler: { bone: '#C4AB89', carved: '#9B7F5B', leather: '#472C19', bronze: '#B8843B', gem: '#FF8C24' },
        bleached_relic: { bone: '#F2EDE2', carved: '#D7CEBC', leather: '#6B492D', bronze: '#B6C0C9', gem: '#45C4FF' }
    };
    const pal = PALETTES[boneFinish] || PALETTES.aged_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        toothCount,
        combW: 0.48 * S,
        toothH: 0.145 * S,
        spineBaseY: 0.132 * S,
        spineArchH: 0.165 * S,
        coreD: 0.024 * S,
        plateD: 0.022 * S,
        endGuardW: 0.044 * S,
        gemY: 0.242 * S,
        rBezel: 0.032 * S,
        rGem: 0.021 * S,
        rRivet: 0.0085 * S,
        rEyelet: 0.015 * S,
        rCord: 0.007 * S,
        rBead: 0.020 * S
    });

    const matBone = makeMat('mat_bone_primary', 'primary_surface', {
        color: pal.bone, roughness: 0.56, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
    });
    const matCarved = makeMat('mat_bone_carved', 'secondary_trim', {
        color: pal.carved, roughness: 0.68, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
    });
    const matBronze = makeMat('mat_bronze_rivet', 'metal_hardware', {
        color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
        microKind: 'metal', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_cord', 'cloth_accent', {
        color: pal.leather, roughness: 0.80, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm'
    });
    const matGem = makeMat('mat_inlay_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matCarvingDecal = makeCanvasDecal('mat_carving_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(72, 49, 28, 0.82)';
        ctx.fillStyle = 'rgba(72, 49, 28, 0.85)';
        ctx.lineWidth = Math.max(3, Math.round(h * 0.045));
        ctx.lineCap = 'round';

        const padX = w * 0.06;
        const padY = h * 0.16;
        ctx.beginPath();
        ctx.moveTo(padX, padY);
        ctx.lineTo(w - padX, padY);
        ctx.moveTo(padX, h - padY);
        ctx.lineTo(w - padX, h - padY);
        ctx.stroke();

        const motifCount = 7;
        for (let i = 0; i < motifCount; i++) {
            const cx = padX + (w - padX * 2) * ((i + 0.5) / motifCount);
            const cy = h * 0.5;
            const rOuter = h * 0.22;
            const rInner = h * 0.11;
            ctx.beginPath();
            ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy, h * 0.042, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { width: 512, height: 160, roughness: 0.76, metalness: 0.0, transparent: true, alphaTest: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.boneFinish] || PALETTES.aged_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bone);
        if (matByName.mat_bone_carved) matByName.mat_bone_carved.color.set(p.carved);
        if (matByName.mat_leather_cord) matByName.mat_leather_cord.color.set(p.leather);
        if (matByName.mat_bronze_rivet) matByName.mat_bronze_rivet.color.set(p.bronze);
        if (matByName.mat_inlay_gem) {
            matByName.mat_inlay_gem.color.set(g);
            setDayEmissive(matByName.mat_inlay_gem, g, 0.18);
            setNightEmissive(matByName.mat_inlay_gem, g, 1.35);
        }
    });

    const evalSpineTopY = (x) => {
        const u = Math.max(-1, Math.min(1, x / (L.combW * 0.5)));
        return L.spineBaseY + L.spineArchH * (0.42 + 0.58 * Math.cos(u * Math.PI * 0.5));
    };

    const buildArchProfile = (halfW, botY, archInset, samples = 14) => {
        const pts = [];
        pts.push([-halfW, botY]);
        pts.push([halfW, botY]);
        for (let i = samples; i >= 0; i--) {
            const x = -halfW + (i / samples) * halfW * 2;
            pts.push([x, evalSpineTopY(x) - archInset]);
        }
        return pts;
    };

    // 1. Primary Spine Core (Composite Tooth-Plate Back)
    const spinePts = buildArchProfile(L.combW * 0.5, L.spineBaseY, 0, 16);
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.coreD, 0.006 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.008 * S
    }));
    const spineMesh = markNamedPart(makeMesh('comb_spine_core', spineGeo, matBone));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // 2. Twin Riveted Connecting Plates (Front +Z and Back -Z)
    const plateHalfW = L.combW * 0.455;
    const platePts = buildArchProfile(plateHalfW, L.spineBaseY + 0.008 * S, 0.015 * S, 14);
    const plateZ = L.coreD * 0.5 + L.plateD * 0.5 - 0.004 * S;

    const plateFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.005 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.006 * S
    }));
    const plateFront = markNamedPart(makeMesh('comb_plate_front', plateFrontGeo, matCarved));
    plateFront.position.set(0, 0, plateZ);
    animGroup.add(plateFront);
    plateFrontGeo.dispose();

    const plateBackGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.005 * S, {
        axis: 'z', bevelSegments: 2, cornerRadius: 0.006 * S
    }));
    const plateBack = markNamedPart(makeMesh('comb_plate_back', plateBackGeo, matCarved));
    plateBack.position.set(0, 0, -plateZ);
    animGroup.add(plateBack);
    plateBackGeo.dispose();

    // Carved ring-and-dot relief decals on both connecting plates
    const decalW = L.combW * 0.62;
    const decalH = 0.052 * S;
    const decalOffsetY = -0.022 * S;
    mountSurfaceDecal('comb_carving_front', plateFront, matCarvingDecal, [decalW, decalH], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, decalOffsetY], conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('comb_carving_back', plateBack, matCarvingDecal, [decalW, decalH], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, decalOffsetY], conformToSurface: 'auto', parent: animGroup
    });

    // 3. Sculpted Dorsal Crest Ridge along Top Arch (Top-Down Polish)
    const crestPts = [];
    const crestRadii = [];
    for (let i = 0; i <= 12; i++) {
        const t = i / 12;
        const x = -L.combW * 0.44 + t * L.combW * 0.88;
        const y = evalSpineTopY(x) + 0.004 * S;
        crestPts.push([x, y, 0]);
        crestRadii.push((0.011 + 0.007 * Math.sin(t * Math.PI)) * S);
    }
    const crestGeo = bakeConvexEdgeHighlight(makeTaperedTube(crestPts, crestRadii, 16, 8, {
        profile: 'd_trim', normalHint: [0, 1, 0]
    }));
    animGroup.add(markNamedPart(makeMesh('comb_crest_ridge', crestGeo, matBone)));
    crestGeo.dispose();

    // 4. Sturdy Sculpted End-Guards (Left & Right Cheek Plates resting on y = 0)
    const endThick = L.coreD * 1.18;
    for (const [side, sgn] of [['l', -1], ['r', 1]]) {
        const guardPts = [
            [-L.endGuardW * 0.36, 0],
            [L.endGuardW * 0.36, 0],
            [L.endGuardW * 0.48, L.spineBaseY + 0.036 * S],
            [-L.endGuardW * 0.48, L.spineBaseY + 0.036 * S]
        ];
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, endThick, 0.005 * S, {
            axis: 'z', bevelSegments: 2, cornerRadius: 0.007 * S
        }));
        const guardMesh = markNamedPart(makeMesh(`comb_end_guard_${side}`, guardGeo, matBone));
        guardMesh.position.set(sgn * (L.combW * 0.5 - L.endGuardW * 0.46), 0, 0);
        animGroup.add(guardMesh);
        guardGeo.dispose();
    }

    // 5. Parametric Carved Bone Teeth (Grounded at y = 0, embedded into spine)
    const innerSpan = L.combW - L.endGuardW * 2.15;
    const toothPitch = innerSpan / L.toothCount;
    const toothW = Math.min(0.022 * S, toothPitch * 0.62);
    const toothFullH = L.toothH + 0.012 * S;
    const toothGeo = makeRoundedBox(toothW, toothFullH, L.coreD * 0.82, 0.0045 * S, {
        segments: 2, smoothness: 2.35, taper: 1.34, taperAnchor: 'bottom'
    });
    for (let i = 0; i < L.toothCount; i++) {
        const tx = -innerSpan * 0.5 + (i + 0.5) * toothPitch;
        const tooth = makeMesh(`comb_tooth_${i + 1}`, toothGeo, matBone);
        tooth.position.set(tx, toothFullH * 0.5, 0);
        tooth.rotation.z = (rand() - 0.5) * 0.025;
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // 6. Domed Bronze Connecting Rivets (Front & Back Arched Row)
    const rivetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.005 * S], [L.rRivet, -0.005 * S],
        [L.rRivet, 0.004 * S], [L.rRivet * 0.68, 0.009 * S], [0, 0.0105 * S]
    ], 10));
    const rivetFracs = [-0.78, -0.44, 0.44, 0.78];
    const plateOuterZ = plateZ + L.plateD * 0.5;
    for (let i = 0; i < rivetFracs.length; i++) {
        const rx = rivetFracs[i] * plateHalfW;
        const ry = L.spineBaseY + (evalSpineTopY(rx) - L.spineBaseY) * 0.56;
        const rf = makeMesh(`comb_rivet_f_${i + 1}`, rivetGeo, matBronze);
        rf.position.set(rx, ry, plateOuterZ - 0.002 * S);
        rf.rotation.x = Math.PI * 0.5;
        animGroup.add(rf);

        const rb = makeMesh(`comb_rivet_b_${i + 1}`, rivetGeo, matBronze);
        rb.position.set(rx, ry, -plateOuterZ + 0.002 * S);
        rb.rotation.x = -Math.PI * 0.5;
        animGroup.add(rb);
    }
    rivetGeo.dispose();

    // 7. Central Hammered Bronze Bezel & Energy Core Inlay Gem (Front & Back)
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.006 * S], [L.rBezel, -0.006 * S],
        [L.rBezel * 1.04, 0.006 * S], [L.rBezel * 0.76, 0.011 * S],
        [L.rBezel * 0.64, 0.005 * S], [0, 0.005 * S]
    ], 14));
    const bezelF = markNamedPart(makeMesh('comb_bezel_front', bezelGeo, matBronze));
    bezelF.position.set(0, L.gemY, plateOuterZ - 0.003 * S);
    bezelF.rotation.x = Math.PI * 0.5;
    animGroup.add(bezelF);

    const bezelB = markNamedPart(makeMesh('comb_bezel_back', bezelGeo, matBronze));
    bezelB.position.set(0, L.gemY, -plateOuterZ + 0.003 * S);
    bezelB.rotation.x = -Math.PI * 0.5;
    animGroup.add(bezelB);
    bezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['y'], limitsDeg: { y: [-180, 180] }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRaw.scale(1.0, 1.15, (plateOuterZ + 0.013 * S) / L.rGem);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw));
    corePivot.add(markNamedPart(makeMesh('comb_core_gem', gemGeo, matGem, false)));
    gemGeo.dispose();

    // 8. Bronze Lanyard Eyelet Ring on Right End-Guard
    const eyeX = L.combW * 0.5 - L.endGuardW * 0.14;
    const eyeY = L.spineBaseY + 0.030 * S;
    const eyeletGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rEyelet, 0.0045 * S, 8, 16));
    const eyeletMesh = markNamedPart(makeMesh('comb_eyelet_ring', eyeletGeo, matBronze));
    eyeletMesh.position.set(eyeX, eyeY, 0);
    eyeletMesh.rotation.y = Math.PI * 0.12;
    animGroup.add(eyeletMesh);
    eyeletGeo.dispose();

    // 9. Optional Asymmetric Braided Leather Lanyard, Toggle Bead & Runic Charm
    if (hasCharmCord) {
        const cordPts = [
            [eyeX + L.rEyelet * 0.65, eyeY - 0.004 * S, 0.002 * S],
            [eyeX + 0.048 * S, eyeY - 0.036 * S, 0.022 * S],
            [eyeX + 0.072 * S, 0.076 * S, 0.046 * S],
            [eyeX + 0.056 * S, 0.024 * S, 0.068 * S],
            [eyeX + 0.022 * S, 0.015 * S, 0.074 * S]
        ];
        const cordGeo = makeTaperedTube(cordPts, L.rCord, 18, 8, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('comb_leather_cord', cordGeo, matLeather)));
        cordGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.016 * S], [L.rBead * 0.70, -0.016 * S],
            [L.rBead, 0], [L.rBead * 0.70, 0.016 * S], [0, 0.016 * S]
        ], 12));
        const beadMesh = markNamedPart(makeMesh('comb_toggle_bead', beadGeo, matCarved));
        beadMesh.position.set(eyeX + 0.062 * S, 0.042 * S, 0.058 * S);
        beadMesh.rotation.set(0.55, 0.3, -0.45);
        animGroup.add(beadMesh);
        beadGeo.dispose();

        const charmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.042 * S, 0.007 * S, 2, 2.4));
        const charmMesh = markNamedPart(makeMesh('comb_runic_charm', charmGeo, matBronze));
        charmMesh.position.set(eyeX + 0.012 * S, 0.013 * S, 0.076 * S);
        charmMesh.rotation.y = 0.42;
        animGroup.add(charmMesh);
        charmGeo.dispose();

        const charmGemRaw = new THREE.OctahedronGeometry(0.010 * S, 0);
        const charmGemGeo = makeFaceted(charmGemRaw);
        const charmGem = makeMesh('comb_charm_inlay', charmGemGeo, matGem, false);
        charmGem.position.set(eyeX + 0.012 * S, 0.025 * S, 0.076 * S);
        animGroup.add(charmGem);
        charmGemGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.spineBaseY + L.spineArchH * 0.35, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_comb_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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