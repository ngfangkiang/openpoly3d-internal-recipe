// Asset: bone_hair_comb | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Carved bone hair comb relic with arched scrimshaw spine, tapered bone teeth, leather lashings, inlaid spirit gem, and skinned bead tassel.

export const meta = {
    id: 'bone_hair_comb',
    name: 'Carved Bone Hair Comb',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'grooming_artifact'],
    sceneTags: ['bone', 'comb', 'hair_comb', 'relic', 'artifact', 'tribal', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        boneFinish: { type: 'select', group: 'style', default: 'aged_ivory', options: ['aged_ivory', 'bleached_antler', 'charred_relic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        toothCount: { type: 'number', group: 'proportion', default: 11, min: 7, max: 15, step: 2 },
        hasTasselAndInlay: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Aged Ivory Relic', values: { boneFinish: 'aged_ivory', accentColor: '', toothCount: 11, hasTasselAndInlay: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Travel Antler Comb', values: { boneFinish: 'bleached_antler', accentColor: '', toothCount: 7, hasTasselAndInlay: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Elder Ceremonial Comb', values: { boneFinish: 'charred_relic', accentColor: '', toothCount: 15, hasTasselAndInlay: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Spirit-Lit Comb', values: { boneFinish: 'aged_ivory', accentColor: '#00E5FF', toothCount: 11, hasTasselAndInlay: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Charred Field Comb', values: { boneFinish: 'charred_relic', accentColor: '#FF9E2C', toothCount: 9, hasTasselAndInlay: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['carved_bone_hairpin', 'ivory_totem_amulet', 'leather_grooming_pouch', 'amber_bead_bracelet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
        makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, makeSkinnedTube, mountPivotAtLocal, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const boneFinish = pick(options.boneFinish, ['aged_ivory', 'bleached_antler', 'charred_relic'], 'aged_ivory');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const rawTeeth = clampInt(options.toothCount, 7, 15, 11);
    const toothCount = rawTeeth % 2 === 0 ? rawTeeth + 1 : rawTeeth;
    const hasTasselAndInlay = options.hasTasselAndInlay !== undefined ? Boolean(options.hasTasselAndInlay) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ boneFinish, accentColor, toothCount, hasTasselAndInlay, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        aged_ivory: { bone: '#EADDC4', carved: '#C9B28E', leather: '#5A3A22', brass: '#D4A24C', gem: '#2EC4B6' },
        bleached_antler: { bone: '#F4EFE4', carved: '#D8CDB8', leather: '#6E4726', brass: '#C8A662', gem: '#3B8C5A' },
        charred_relic: { bone: '#B8A084', carved: '#8A7156', leather: '#3F2818', brass: '#B8873D', gem: '#FF9E2C' }
    };
    const pal = PALETTES[boneFinish] || PALETTES.aged_ivory;
    const gemHex = resolveHex(accentColor, pal.gem);

    const widthScale = 0.82 + (toothCount - 7) * 0.045;
    const L = strictLayout({
        S,
        toothCount,
        combW: 0.34 * widthScale * S,
        spineHalfW: 0.17 * widthScale * S,
        toothH: 0.175 * S,
        spineBotY: 0.162 * S,
        crestH: 0.155 * S,
        totalH: 0.317 * S,
        spineD: 0.036 * S,
        guardW: 0.028 * S,
        guardD: 0.042 * S,
        rTooth: 0.0085 * S,
        rGem: 0.028 * S,
        rBezel: 0.036 * S,
        rRivet: 0.0075 * S,
        rBead: 0.014 * S,
        rCord: 0.0055 * S,
        gemY: 0.236 * S,
        eyeletX: (0.17 * widthScale - 0.022) * S,
        eyeletY: 0.205 * S
    });

    const matBone = makeMat('mat_bone_primary', 'primary_surface', {
        color: pal.bone, roughness: 0.46, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'subtle'
    });
    const matBoneCarved = makeMat('mat_bone_carved', 'secondary_trim', {
        color: pal.carved, roughness: 0.62, metalness: 0.02,
        microKind: 'horn_bone', aoMode: 'warm', weathering: 'subtle'
    });
    const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
        color: pal.leather, roughness: 0.78, metalness: 0.02,
        microKind: 'leather', aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGem = makeMat('mat_spirit_gem', 'emissive_core', {
        color: gemHex, roughness: 0.14, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matScrimshaw = makeCanvasDecal('mat_scrimshaw_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#4A3422';
        ctx.fillStyle = '#4A3422';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 7;

        ctx.beginPath();
        ctx.moveTo(w * 0.08, h * 0.78);
        ctx.quadraticCurveTo(w * 0.50, h * 0.12, w * 0.92, h * 0.78);
        ctx.stroke();

        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(w * 0.14, h * 0.86);
        ctx.lineTo(w * 0.86, h * 0.86);
        ctx.stroke();

        for (const side of [-1, 1]) {
            const cx = w * (0.5 + side * 0.26);
            const cy = h * 0.62;
            ctx.lineWidth = 6;
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.055, 0, Math.PI * 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(cx, cy, w * 0.018, 0, Math.PI * 2);
            ctx.fill();

            ctx.lineWidth = 5;
            for (let k = 0; k < 3; k++) {
                const bx = w * (0.5 + side * (0.14 + k * 0.095));
                ctx.beginPath();
                ctx.moveTo(bx - 12, h * 0.82);
                ctx.lineTo(bx, h * 0.72);
                ctx.lineTo(bx + 12, h * 0.82);
                ctx.stroke();
            }
        }

        ctx.lineWidth = 5;
        for (let i = -2; i <= 2; i++) {
            const tx = w * (0.5 + i * 0.07);
            const ty = h * (0.28 + Math.abs(i) * 0.045);
            ctx.beginPath();
            ctx.moveTo(tx, ty);
            ctx.lineTo(tx, ty + h * 0.08);
            ctx.stroke();
        }
    }, { width: 512, height: 256, roughness: 0.68, metalness: 0.0, transparent: true, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.boneFinish] || PALETTES.aged_ivory;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bone);
        if (matByName.mat_bone_carved) matByName.mat_bone_carved.color.set(p.carved);
        if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
        if (matByName.mat_spirit_gem) {
            matByName.mat_spirit_gem.color.set(g);
            setDayEmissive(matByName.mat_spirit_gem, g, 0.18);
            setNightEmissive(matByName.mat_spirit_gem, g, 1.35);
        }
    });

    // 1. Primary Arched Carved Bone Spine
    const spinePts = [];
    const archSteps = 16;
    spinePts.push([-L.spineHalfW, L.spineBotY]);
    spinePts.push([L.spineHalfW, L.spineBotY]);
    for (let i = 0; i <= archSteps; i++) {
        const t = i / archSteps;
        const x = L.spineHalfW * Math.cos(t * Math.PI);
        const archSin = Math.sin(t * Math.PI);
        const shoulderLift = 0.28 * L.crestH * Math.pow(archSin, 0.55);
        const crownPeak = 0.72 * L.crestH * Math.pow(archSin, 1.35);
        const scallop = 0.007 * S * Math.sin(t * Math.PI * 5);
        spinePts.push([x, L.spineBotY + shoulderLift + crownPeak + scallop]);
    }
    const spineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spinePts, L.spineD, 0.008 * S, {
        axis: 'z', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    }));
    const spineMesh = markNamedPart(makeMesh('comb_arched_spine', spineGeo, matBone));
    animGroup.add(spineMesh);
    spineGeo.dispose();

    // Scrimshaw etched decals on front (+Z) and back (-Z) faces
    mountSurfaceDecal('comb_scrimshaw_front', spineMesh, matScrimshaw, [L.combW * 0.64, L.crestH * 0.54], {
        face: '+z', surfaceOffset: 0.0045, offsetUV: [0, -0.008 * S], conformToSurface: 'auto'
    });
    mountSurfaceDecal('comb_scrimshaw_back', spineMesh, matScrimshaw, [L.combW * 0.64, L.crestH * 0.54], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.008 * S], conformToSurface: 'auto'
    });

    // 2. Sculpted Lower Spine Bolster Bar
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.combW * 0.96, 0.028 * S, L.spineD + 0.012 * S, 0.008 * S, 2, 2.4
    ));
    const bolsterMesh = markNamedPart(makeMesh('comb_spine_bolster', bolsterGeo, matBoneCarved));
    bolsterMesh.position.set(0, L.spineBotY + 0.004 * S, 0);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    // 3. Dorsal Crest Carved Knuckles (top-down silhouette polish)
    const crestBeadCount = 5;
    for (let i = 0; i < crestBeadCount; i++) {
        const u = (i + 1) / (crestBeadCount + 1);
        const x = L.spineHalfW * 0.78 * Math.cos(u * Math.PI);
        const archSin = Math.sin(u * Math.PI);
        const y = L.spineBotY + (0.28 * Math.pow(archSin, 0.55) + 0.72 * Math.pow(archSin, 1.35)) * L.crestH;
        const beadW = (0.022 + 0.008 * archSin) * S;
        const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(beadW, 0.018 * S, L.spineD * 0.76, 0.006 * S, 2, 2.3));
        const bead = makeMesh(`comb_crest_knuckle_${i + 1}`, beadGeo, matBoneCarved);
        bead.position.set(x, y - 0.002 * S, 0);
        bead.rotation.z = (u - 0.5) * 0.55;
        animGroup.add(bead);
        beadGeo.dispose();
    }

    // 4. Chunky Outer Guard Tines (Left & Right)
    for (const [idx, sgn] of [-1, 1].entries()) {
        const tag = sgn < 0 ? 'l' : 'r';
        const gx = sgn * (L.spineHalfW - L.guardW * 0.45);
        const guardPts = [
            [-L.guardW * 0.42, 0.002 * S],
            [L.guardW * 0.42, 0.002 * S],
            [L.guardW * (sgn > 0 ? 0.62 : 0.48), L.toothH * 0.55],
            [L.guardW * (sgn > 0 ? 0.56 : 0.45), L.spineBotY + 0.018 * S],
            [-L.guardW * (sgn < 0 ? 0.56 : 0.45), L.spineBotY + 0.018 * S],
            [-L.guardW * (sgn < 0 ? 0.62 : 0.48), L.toothH * 0.55]
        ];
        const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardD, 0.006 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.12
        }));
        const guard = markNamedPart(makeMesh(`comb_guard_tine_${tag}`, guardGeo, matBone));
        guard.position.set(gx, 0, 0);
        animGroup.add(guard);
        guardGeo.dispose();

        // Twin Leather Sinew Shoulder Wraps on each side
        for (let b = 0; b < 2; b++) {
            const bandGeo = makeRoundedBox(
                0.026 * S, 0.015 * S, L.guardD + 0.014 * S, 0.006 * S, 2, 2.4
            );
            const band = makeMesh(`comb_leather_wrap_${tag}_${b + 1}`, bandGeo, matLeather);
            band.position.set(sgn * (L.spineHalfW - 0.022 * S), L.spineBotY + (0.002 + b * 0.019) * S, 0);
            band.rotation.z = sgn * (0.06 - b * 0.03);
            animGroup.add(band);
            bandGeo.dispose();
        }
    }

    // 5. Tapered Carved Bone Teeth Row (grounded evenly at y = 0)
    const innerSpan = L.combW - L.guardW * 2.55;
    const toothStep = innerSpan / (toothCount + 1);
    const toothGeo = makeLatheProfile([
        [0, 0],
        [L.rTooth * 0.34, 0.003 * S],
        [L.rTooth * 0.56, L.toothH * 0.18],
        [L.rTooth * 0.86, L.toothH * 0.72],
        [L.rTooth * 1.06, L.spineBotY + 0.014 * S],
        [0, L.spineBotY + 0.014 * S]
    ], 10, [1.0, 1.0, 0.74]);
    for (let i = 0; i < toothCount; i++) {
        const tx = -innerSpan * 0.5 + (i + 1) * toothStep;
        const tooth = makeMesh(`comb_tooth_${i + 1}`, toothGeo, i % 2 === 0 ? matBone : matBoneCarved);
        tooth.position.set(tx, 0, 0);
        tooth.rotation.z = (rand() - 0.5) * 0.018;
        animGroup.add(tooth);
    }
    toothGeo.dispose();

    // 6. Optional Inlaid Spirit Gem, Brass Rivets & Skinned Bead Tassel
    if (hasTasselAndInlay) {
        // Hammered brass front bezel
        const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBezel, 0], [L.rBezel * 1.04, 0.011 * S],
            [L.rBezel * 0.80, 0.016 * S], [L.rBezel * 0.74, 0.006 * S], [0, 0.006 * S]
        ], 14));
        const bezel = markNamedPart(makeMesh('comb_gem_bezel', bezelGeo, matBrass));
        bezel.rotation.x = Math.PI * 0.5;
        bezel.position.set(0, L.gemY, L.spineD * 0.5 - 0.002 * S);
        animGroup.add(bezel);
        bezelGeo.dispose();

        // Energy core pivot + faceted inlaid spirit gem
        const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemY, L.spineD * 0.5 + 0.005 * S], {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
        });
        const gemBase = new THREE.OctahedronGeometry(L.rGem, 1);
        gemBase.scale(1.0, 1.15, 0.52);
        const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemBase));
        const gemMesh = markNamedPart(makeMesh('comb_spirit_gem', gemGeo, matGem, false));
        corePivot.add(gemMesh);
        gemGeo.dispose();

        // Rear brass medallion stud (back_34 detail)
        const backMedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0], [L.rBezel * 0.72, 0], [L.rBezel * 0.64, 0.010 * S], [0, 0.012 * S]
        ], 12));
        const backMed = makeMesh('comb_back_medallion', backMedGeo, matBrass);
        backMed.rotation.x = -Math.PI * 0.5;
        backMed.position.set(0, L.gemY, -L.spineD * 0.5 + 0.002 * S);
        animGroup.add(backMed);
        backMedGeo.dispose();

        // 4 Brass hardware rivets flanking the leather wraps (front + back)
        const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
        rivetGeo.scale(1.0, 1.0, 0.65);
        for (const sgnX of [-1, 1]) {
            for (const sgnZ of [-1, 1]) {
                const tag = `${sgnX < 0 ? 'l' : 'r'}_${sgnZ > 0 ? 'f' : 'b'}`;
                const rivet = makeMesh(`comb_brass_rivet_${tag}`, rivetGeo, matBrass);
                rivet.position.set(
                    sgnX * (L.spineHalfW - 0.044 * S),
                    L.spineBotY + 0.018 * S,
                    sgnZ * (L.spineD * 0.5 + 0.004 * S)
                );
                animGroup.add(rivet);
            }
        }
        rivetGeo.dispose();

        // Brass lanyard eyelet ring on right shoulder (+X asymmetry)
        const ringPts = [];
        const ringR = 0.014 * S;
        for (let k = 0; k < 12; k++) {
            const a = (k / 12) * Math.PI * 2;
            ringPts.push([L.eyeletX + 0.016 * S + Math.cos(a) * ringR, L.eyeletY + Math.sin(a) * ringR, 0]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.0042 * S, 14, 6, { closed: true });
        animGroup.add(markNamedPart(makeMesh('comb_lanyard_ring', ringGeo, matBrass)));
        ringGeo.dispose();

        // Skinned braided cord + carved bone bead tassel
        const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [L.eyeletX + 0.026 * S, L.eyeletY - 0.008 * S, 0], {
            role: 'tassel_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 25], z: [-30, 30] }
        });
        const cordPts = [
            [0, 0, 0],
            [0.014 * S, -0.042 * S, 0.004 * S],
            [0.022 * S, -0.090 * S, -0.003 * S],
            [0.026 * S, -0.132 * S, 0.005 * S]
        ];
        const tasselRig = makeSkinnedTube('comb_tassel_cord', cordPts, [L.rCord, L.rCord * 0.92, L.rCord * 0.85, L.rCord * 0.78], matLeather, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true, tubularSeg: 12, radialSeg: 6
        });

        const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -L.rBead * 1.1], [L.rBead * 0.62, -L.rBead * 0.95], [L.rBead, 0],
            [L.rBead * 0.62, L.rBead * 0.95], [0, L.rBead * 1.1]
        ], 10));
        const boneBead = markNamedPart(makeMesh('comb_tassel_bone_bead', beadGeo, matBone));
        boneBead.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] + 0.014 * S, tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(boneBead);
        beadGeo.dispose();

        const tipGemBase = new THREE.OctahedronGeometry(L.rBead * 0.62, 0);
        const tipGemGeo = bakeConvexEdgeHighlight(makeFaceted(tipGemBase));
        const tipBead = makeMesh('comb_tassel_tip_gem', tipGemGeo, matGem, false);
        tipBead.position.set(tasselRig.tipLocalPos[0], tasselRig.tipLocalPos[1] - 0.008 * S, tasselRig.tipLocalPos[2]);
        tasselRig.tipBone.add(tipBead);
        tipGemGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_comb_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}