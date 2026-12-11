// Asset: prayer_beads | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted artisan prayer beads loop with guru bead, faceted spacer gems, skinned silk tassel, optional brocade cushion & side charm.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center (auto-bottom)

export const meta = {
    id: 'prayer_beads',
    name: 'Sandalwood Prayer Beads',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'relic_charm'],
    sceneTags: ['prayer_beads', 'mala', 'tasbih', 'beads', 'relic', 'loot', 'pickup', 'wood', 'tassel', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        materialStyle: { type: 'select', group: 'style', default: 'sandalwood', options: ['sandalwood', 'jade_lotus', 'obsidian_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        beadCount: { type: 'number', group: 'proportion', default: 18, min: 14, max: 24, step: 2 },
        hasDisplayCushion: { type: 'boolean', group: 'structure', default: true },
        hasTasselCharm: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Sandalwood Relic',
            values: { materialStyle: 'sandalwood', accentColor: '', beadCount: 18, hasDisplayCushion: true, hasTasselCharm: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Strand',
            values: { materialStyle: 'sandalwood', accentColor: '', beadCount: 14, hasDisplayCushion: false, hasTasselCharm: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Jade Mala',
            values: { materialStyle: 'jade_lotus', accentColor: '', beadCount: 24, hasDisplayCushion: true, hasTasselCharm: true, nightMode: false, scale: 1.20 }
        },
        night_or_state: {
            label: 'Luminous Obsidian',
            values: { materialStyle: 'obsidian_gold', accentColor: '#FF9E2C', beadCount: 20, hasDisplayCushion: true, hasTasselCharm: false, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Bare Celestial Strand',
            values: { materialStyle: 'jade_lotus', accentColor: '#00E5FF', beadCount: 16, hasDisplayCushion: false, hasTasselCharm: true, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['incense_censer_burner', 'brass_meditation_bell', 'carved_wooden_scroll_case', 'lotus_jade_amulet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal,
        mountSurfaceDecal, mountPivotAtLocal, makeSkinnedTube, registerJoint,
        registerStyleUpdater, inferPropVfxRoleProfile, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const materialStyle = pick(options.materialStyle, ['sandalwood', 'jade_lotus', 'obsidian_gold'], 'sandalwood');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const beadCount = clampInt(options.beadCount, 14, 24, 18);
    const hasDisplayCushion = options.hasDisplayCushion !== undefined ? Boolean(options.hasDisplayCushion) : true;
    const hasTasselCharm = options.hasTasselCharm !== undefined ? Boolean(options.hasTasselCharm) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ materialStyle, accentColor, beadCount, hasDisplayCushion, hasTasselCharm, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: materialStyle === 'obsidian_gold' ? 'legendary' : materialStyle === 'jade_lotus' ? 'epic' : 'rare'
    });

    const PALETTES = {
        sandalwood: {
            bead: '#8C5230',
            hardware: '#D4A24C',
            silk: '#B8333E',
            cushion: '#5E2430',
            cushionTrim: '#D4A24C',
            baseWood: '#4A2B18',
            gem: '#FF9E2C'
        },
        jade_lotus: {
            bead: '#3E8C6E',
            hardware: '#D8B45A',
            silk: '#2C5E8A',
            cushion: '#243B4A',
            cushionTrim: '#E2C285',
            baseWood: '#3A2C22',
            gem: '#00E5FF'
        },
        obsidian_gold: {
            bead: '#2C313A',
            hardware: '#E0AE48',
            silk: '#8A2B48',
            cushion: '#31263B',
            cushionTrim: '#E0AE48',
            baseWood: '#231F26',
            gem: '#FF9E2C'
        }
    };
    const pal = PALETTES[materialStyle] || PALETTES.sandalwood;
    const gemHex = resolveHex(accentColor, pal.gem);

    const loopScale = 0.90 + (beadCount - 14) * 0.015;
    const loopRxRaw = 0.125 * loopScale * S;
    const loopRzRaw = 0.145 * loopScale * S;
    const approxCirc = Math.PI * (3 * (loopRxRaw + loopRzRaw) - Math.sqrt((3 * loopRxRaw + loopRzRaw) * (loopRxRaw + 3 * loopRzRaw)));
    const rBeadRaw = clamp((approxCirc / (beadCount + 1.2)) * 0.43, 0.0155 * S, 0.0235 * S, 0.020 * S);
    const rGuruRaw = rBeadRaw * 1.46;
    const baseFootH = hasDisplayCushion ? 0.014 * S : 0;
    const cushionBodyH = hasDisplayCushion ? 0.048 * S : 0;
    const cushionPadTopY = hasDisplayCushion ? baseFootH + cushionBodyH + 0.006 * S : 0;
    const beadCenterYRaw = hasDisplayCushion ? cushionPadTopY + rBeadRaw * 0.72 : rBeadRaw;
    const guruYRaw = hasDisplayCushion ? cushionPadTopY + rGuruRaw * 0.72 : rGuruRaw * 0.94;
    const loopCenterZRaw = -0.028 * S;

    const L = strictLayout({
        S,
        beadCount,
        loopRx: loopRxRaw,
        loopRz: loopRzRaw,
        loopCenterZ: loopCenterZRaw,
        rBead: rBeadRaw,
        rGuru: rGuruRaw,
        rSpacer: rBeadRaw * 0.92,
        rCord: 0.0046 * S,
        rMedallion: 0.026 * S,
        baseFootH,
        cushionBodyH,
        cushionPadTopY,
        cushionW: Math.max(0.38 * S, loopRxRaw * 2 + rBeadRaw * 5.2),
        cushionD: Math.max(0.46 * S, loopRzRaw * 2 + 0.21 * S),
        beadCenterY: beadCenterYRaw,
        guruY: guruYRaw,
        guruZ: loopCenterZRaw + loopRzRaw + rBeadRaw * 0.55,
        tasselLen: 0.095 * S
    });

    const matBead = makeMat('mat_bead_wood', 'wood_natural', {
        color: pal.bead,
        roughness: materialStyle === 'jade_lotus' ? 0.42 : 0.62,
        metalness: 0.03,
        microKind: materialStyle === 'jade_lotus' ? 'stone' : 'wood',
        aoMode: 'warm'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        microKind: 'metal'
    });
    const matSilk = makeMat('mat_cord_silk', 'cloth_accent', {
        color: pal.silk,
        roughness: 0.78,
        metalness: 0.02,
        microKind: 'cloth',
        aoMode: 'warm'
    });
    const matCushion = makeMat('mat_cushion_brocade', 'cloth_accent', {
        color: pal.cushion,
        roughness: 0.86,
        metalness: 0.0,
        microKind: 'cloth_fold',
        aoMode: 'warm'
    });
    const matBaseWood = makeMat('mat_plinth_wood', 'wood_natural', {
        color: pal.baseWood,
        roughness: 0.68,
        metalness: 0.04,
        microKind: 'wood',
        aoMode: 'warm'
    });
    const matGem = makeMat('mat_relic_gem', 'emissive_core', {
        color: gemHex,
        roughness: 0.12,
        metalness: 0.16,
        emissive: gemHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matMedallionDecal = makeCanvasDecal('mat_charm_mandala', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.46;
        ctx.fillStyle = '#B88632';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FFF0C2';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.86, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#5A3A12';
        ctx.lineWidth = w * 0.024;
        for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2;
            const px = cx + Math.cos(a) * rMax * 0.46;
            const py = cy + Math.sin(a) * rMax * 0.46;
            ctx.beginPath();
            ctx.arc(px, py, rMax * 0.22, 0, Math.PI * 2);
            ctx.stroke();
        }

        ctx.fillStyle = '#FFE49E';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#5A3A12';
        ctx.lineWidth = w * 0.02;
        ctx.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.materialStyle] || PALETTES.sandalwood;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_bead_wood) {
            matByName.mat_bead_wood.color.set(p.bead);
            matByName.mat_bead_wood.roughness = applied.materialStyle === 'jade_lotus' ? 0.42 : 0.62;
        }
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_cord_silk) matByName.mat_cord_silk.color.set(p.silk);
        if (matByName.mat_cushion_brocade) matByName.mat_cushion_brocade.color.set(p.cushion);
        if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.baseWood);
        if (matByName.mat_relic_gem) {
            matByName.mat_relic_gem.color.set(g);
            setDayEmissive(matByName.mat_relic_gem, g, 0.22);
            setNightEmissive(matByName.mat_relic_gem, g, 1.35);
        }
    });

    // ---- 1. Optional Brocade Display Cushion & Stepped Wooden Base ----
    if (hasDisplayCushion) {
        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cushionW * 0.90, L.baseFootH, L.cushionD * 0.90, 0.008 * S, 2, 2.4));
        const baseMesh = markNamedPart(makeMesh('cushion_wooden_plinth', baseGeo, matBaseWood));
        baseMesh.position.set(0, L.baseFootH * 0.5, 0.012 * S);
        animGroup.add(baseMesh);
        baseGeo.dispose();

        const cushGeo = makeRoundedBox(L.cushionW, L.cushionBodyH, L.cushionD, 0.022 * S, 3, 2.35);
        const cushMesh = markNamedPart(makeMesh('display_brocade_cushion', cushGeo, matCushion));
        cushMesh.position.set(0, L.baseFootH + L.cushionBodyH * 0.5, 0.012 * S);
        animGroup.add(cushMesh);
        cushGeo.dispose();

        const padGeo = makeRoundedBox(L.cushionW * 0.82, 0.012 * S, L.cushionD * 0.82, 0.012 * S, 2, 2.3);
        const padMesh = makeMesh('cushion_top_inlay', padGeo, matSilk);
        padMesh.position.set(0, L.baseFootH + L.cushionBodyH, 0.012 * S);
        animGroup.add(padMesh);
        padGeo.dispose();

        const pipePts = [];
        const pipeRx = L.cushionW * 0.495;
        const pipeRz = L.cushionD * 0.495;
        const pipeY = L.baseFootH + L.cushionBodyH * 0.52;
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            const c = Math.cos(a);
            const sn = Math.sin(a);
            const sx = Math.sign(c) * Math.pow(Math.abs(c), 0.72) * pipeRx;
            const sz = Math.sign(sn) * Math.pow(Math.abs(sn), 0.72) * pipeRz + 0.012 * S;
            pipePts.push([sx, pipeY, sz]);
        }
        const pipeGeo = makeTaperedTube(pipePts, 0.0052 * S, 28, 6, { closed: true });
        animGroup.add(makeMesh('cushion_gold_piping', pipeGeo, matHardware));
        pipeGeo.dispose();

        const cornerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.010 * S], [0.011 * S, -0.008 * S], [0.014 * S, 0], [0.010 * S, 0.010 * S], [0, 0.013 * S]
        ], 10));
        for (const [ci, cx, cz] of [
            [1, -L.cushionW * 0.44, -L.cushionD * 0.44 + 0.012 * S],
            [2, L.cushionW * 0.44, -L.cushionD * 0.44 + 0.012 * S],
            [3, -L.cushionW * 0.44, L.cushionD * 0.44 + 0.012 * S],
            [4, L.cushionW * 0.44, L.cushionD * 0.44 + 0.012 * S]
        ]) {
            const stud = makeMesh(`cushion_corner_stud_${ci}`, cornerGeo, matHardware);
            stud.position.set(cx, pipeY, cz);
            animGroup.add(stud);
        }
        cornerGeo.dispose();
    }

    // ---- 2. Continuous Threaded Silk Cord Loop ----
    const evalLoopPoint = (theta) => {
        const x = Math.sin(theta) * L.loopRx;
        const z = L.loopCenterZ + Math.cos(theta) * L.loopRz;
        const frontPull = Math.pow(Math.max(0, Math.cos(theta)), 3);
        const y = L.beadCenterY + (L.guruY - L.beadCenterY) * frontPull * 0.75;
        return [x, y, z];
    };

    const cordPts = [];
    for (let i = 0; i < 32; i++) {
        const th = (i / 32) * Math.PI * 2;
        cordPts.push(evalLoopPoint(th));
    }
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 36, 8, { closed: true });
    animGroup.add(markNamedPart(makeMesh('prayer_bead_cord_loop', cordGeo, matSilk)));
    cordGeo.dispose();

    // ---- 3. Sculpted Wood Beads & Faceted Gemstone Spacer Beads ----
    const stdBeadGeo = makeLatheProfile([
        [0, -L.rBead * 0.88],
        [L.rBead * 0.42, -L.rBead * 0.88],
        [L.rBead * 0.86, -L.rBead * 0.56],
        [L.rBead, 0],
        [L.rBead * 0.86, L.rBead * 0.56],
        [L.rBead * 0.42, L.rBead * 0.88],
        [0, L.rBead * 0.88]
    ], 12);

    const spacerGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -L.rSpacer * 0.90],
        [L.rSpacer * 0.55, -L.rSpacer * 0.78],
        [L.rSpacer * 1.04, 0],
        [L.rSpacer * 0.55, L.rSpacer * 0.78],
        [0, L.rSpacer * 0.90]
    ], 8)));

    const washerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rCord * 0.85, -0.0032 * S],
        [L.rBead * 0.66, -0.0026 * S],
        [L.rBead * 0.66, 0.0026 * S],
        [L.rCord * 0.85, 0.0032 * S]
    ], 10));

    const q1 = Math.round(L.beadCount * 0.25);
    const q2 = Math.round(L.beadCount * 0.50);
    const q3 = Math.round(L.beadCount * 0.75);
    const spacerIndices = new Set([q1, q2, q3]);

    const upVec = new THREE.Vector3(0, 1, 0);
    const tanVec = new THREE.Vector3();
    const beadQuat = new THREE.Quaternion();

    for (let i = 1; i <= L.beadCount; i++) {
        const frac = i / (L.beadCount + 1);
        const th = frac * Math.PI * 2;
        const p = evalLoopPoint(th);
        const pNext = evalLoopPoint(th + 0.05);
        const pPrev = evalLoopPoint(th - 0.05);
        tanVec.set(pNext[0] - pPrev[0], pNext[1] - pPrev[1], pNext[2] - pPrev[2]).normalize();
        beadQuat.setFromUnitVectors(upVec, tanVec);

        const isSpacer = spacerIndices.has(i);
        const mesh = makeMesh(
            isSpacer ? `prayer_spacer_gem_${i}` : `prayer_bead_${i}`,
            isSpacer ? spacerGemGeo : stdBeadGeo,
            isSpacer ? matGem : matBead
        );
        mesh.position.set(p[0], p[1], p[2]);
        mesh.quaternion.copy(beadQuat);
        if (!isSpacer) {
            mesh.rotateZ((rand() - 0.5) * 0.09);
            mesh.rotateX((rand() - 0.5) * 0.07);
        }
        animGroup.add(mesh);

        if (isSpacer) {
            for (const [wi, dir] of [[1, -1], [2, 1]]) {
                const wMesh = makeMesh(`spacer_brass_washer_${i}_${wi}`, washerGeo, matHardware);
                wMesh.position.set(
                    p[0] + tanVec.x * dir * (L.rSpacer * 0.94),
                    p[1] + tanVec.y * dir * (L.rSpacer * 0.94),
                    p[2] + tanVec.z * dir * (L.rSpacer * 0.94)
                );
                wMesh.quaternion.copy(beadQuat);
                animGroup.add(wMesh);
            }
        }
    }
    stdBeadGeo.dispose();
    spacerGemGeo.dispose();
    washerGeo.dispose();

    // ---- 4. Hero Guru / Master Bead + Ornate Brass Caps + Core Pivot ----
    const guruGeo = makeLatheProfile([
        [0, -L.rGuru * 0.96],
        [L.rGuru * 0.52, -L.rGuru * 0.92],
        [L.rGuru * 0.94, -L.rGuru * 0.52],
        [L.rGuru, 0],
        [L.rGuru * 0.94, L.rGuru * 0.52],
        [L.rGuru * 0.52, L.rGuru * 0.92],
        [0, L.rGuru * 0.96]
    ], 16);
    const guruMesh = markNamedPart(makeMesh('guru_master_bead', guruGeo, matBead));
    guruMesh.position.set(0, L.guruY, L.guruZ);
    guruMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(guruMesh);
    guruGeo.dispose();

    const guruBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rGuru * 0.94, -0.0055 * S],
        [L.rGuru * 1.08, -0.0038 * S],
        [L.rGuru * 1.08, 0.0038 * S],
        [L.rGuru * 0.94, 0.0055 * S]
    ], 16));
    const guruBand = makeMesh('guru_equator_band', guruBandGeo, matHardware);
    guruBand.position.set(0, L.guruY, L.guruZ);
    guruBand.rotation.x = Math.PI * 0.5;
    animGroup.add(guruBand);
    guruBandGeo.dispose();

    const guruCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGuru * 0.72, 0],
        [L.rGuru * 0.64, 0.008 * S],
        [L.rGuru * 0.42, 0.014 * S],
        [0, 0.015 * S]
    ], 14));
    const guruCapBack = makeMesh('guru_cap_rear', guruCapGeo, matHardware);
    guruCapBack.position.set(0, L.guruY, L.guruZ - L.rGuru * 0.82);
    guruCapBack.rotation.x = -Math.PI * 0.5;
    animGroup.add(guruCapBack);

    const guruCapFront = makeMesh('guru_cap_front', guruCapGeo, matHardware);
    guruCapFront.position.set(0, L.guruY, L.guruZ + L.rGuru * 0.82);
    guruCapFront.rotation.x = Math.PI * 0.5;
    animGroup.add(guruCapFront);
    guruCapGeo.dispose();

    const coreBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGuru * 0.44, 0],
        [L.rGuru * 0.48, 0.007 * S],
        [L.rGuru * 0.34, 0.010 * S],
        [0, 0.006 * S]
    ], 12));
    const coreBezel = makeMesh('guru_crown_bezel', coreBezelGeo, matHardware);
    coreBezel.position.set(0, L.guruY + L.rGuru * 0.84, L.guruZ);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.guruY + L.rGuru * 0.98, L.guruZ], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y' }
    });
    const rGem = L.rGuru * 0.34;
    const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -rGem * 0.65],
        [rGem, 0],
        [rGem * 0.62, rGem * 0.72],
        [0, rGem * 0.92]
    ], 8)));
    corePivot.add(markNamedPart(makeMesh('guru_relic_core_gem', coreGemGeo, matGem)));
    coreGemGeo.dispose();

    // ---- 5. Tassel Bell, Braided Knot & Skinned Silk Tassel Chain ----
    const bellStartZ = L.guruZ + L.rGuru * 0.98;
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rGuru * 0.38, 0],
        [L.rGuru * 0.52, 0.012 * S],
        [L.rGuru * 0.62, 0.024 * S],
        [L.rGuru * 0.44, 0.026 * S],
        [0, 0.020 * S]
    ], 14));
    const bellMesh = markNamedPart(makeMesh('tassel_brass_bell', bellGeo, matHardware));
    bellMesh.position.set(0, L.guruY - 0.003 * S, bellStartZ);
    bellMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(bellMesh);
    bellGeo.dispose();

    const knotGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.12, scaleY: 0.85, scaleZ: 1.05, seed: 17 });
    const knotMesh = makeMesh('tassel_silk_knot', knotGeo, matSilk);
    knotMesh.position.set(0, L.guruY - 0.006 * S, bellStartZ + 0.025 * S);
    animGroup.add(knotMesh);
    knotGeo.dispose();

    const bindRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0.007 * S, -0.004 * S],
        [0.0135 * S, -0.0035 * S],
        [0.0135 * S, 0.0035 * S],
        [0.007 * S, 0.004 * S]
    ], 12));
    const bindRing = makeMesh('tassel_binding_ring', bindRingGeo, matHardware);
    bindRing.position.set(0, L.guruY - 0.007 * S, bellStartZ + 0.036 * S);
    bindRing.rotation.x = Math.PI * 0.5;
    animGroup.add(bindRing);
    bindRingGeo.dispose();

    const tasselStartY = L.guruY - 0.007 * S;
    const tasselStartZ = bellStartZ + 0.035 * S;
    const tasselFloorDrop = Math.max(0, tasselStartY - (hasDisplayCushion ? L.cushionPadTopY + 0.018 * S : 0.018 * S));

    const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [0, tasselStartY, tasselStartZ], {
        role: 'tassel_root',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'y'],
        limitsDeg: { x: [-18, 22], y: [-35, 35] }
    });

    const tasselPts = [
        [0, 0, 0],
        [0.004 * S, -tasselFloorDrop * 0.45, L.tasselLen * 0.34],
        [-0.005 * S, -tasselFloorDrop * 0.88, L.tasselLen * 0.68],
        [0.003 * S, -tasselFloorDrop, L.tasselLen]
    ];
    const tasselRadii = [0.0085 * S, 0.0145 * S, 0.0195 * S, 0.0215 * S];
    const tasselRig = makeSkinnedTube('prayer_silk_tassel', tasselPts, tasselRadii, matSilk, {
        boneCount: 3,
        bonePrefix: 'tassel',
        parent: tasselPivot,
        tubularSeg: 14,
        radialSeg: 10,
        profile: 'round'
    });
    markNamedPart(tasselRig.mesh);
    for (let bi = 0; bi < tasselRig.bones.length; bi++) {
        registerJoint(tasselRig.bones[bi], {
            role: 'cloth_chain',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-16, 16], y: [-24, 24], z: [-14, 14] }
        });
    }

    // ---- 6. Optional Asymmetric Side Counter Charm & Engraved Brass Medallion ----
    if (hasTasselCharm) {
        const charmRestY = hasDisplayCushion ? L.cushionPadTopY + 0.005 * S : 0.005 * S;
        const charmPts = [
            [L.rGuru * 0.72, L.guruY - L.rGuru * 0.15, L.guruZ + 0.008 * S],
            [L.rGuru * 1.85, (L.guruY + charmRestY) * 0.55, L.guruZ + 0.032 * S],
            [L.rGuru * 2.75, charmRestY + 0.004 * S, L.guruZ + 0.056 * S],
            [L.rGuru * 3.35, charmRestY + 0.002 * S, L.guruZ + 0.072 * S]
        ];
        const charmCordGeo = makeTaperedTube(charmPts, L.rCord * 0.82, 12, 6);
        animGroup.add(makeMesh('side_counter_cord', charmCordGeo, matSilk));
        charmCordGeo.dispose();

        const miniBeadGeo = makeLatheProfile([
            [0, -0.0085 * S], [0.0075 * S, -0.006 * S], [0.0095 * S, 0], [0.0075 * S, 0.006 * S], [0, 0.0085 * S]
        ], 10);
        for (const [mi, pt] of [[1, charmPts[1]], [2, charmPts[2]]]) {
            const mb = makeMesh(`side_counter_bead_${mi}`, miniBeadGeo, mi === 1 ? matHardware : matGem);
            mb.position.set(pt[0], pt[1], pt[2]);
            mb.rotation.z = -0.72;
            animGroup.add(mb);
        }
        miniBeadGeo.dispose();

        const medPos = [charmPts[3][0] + L.rMedallion * 0.62, charmRestY, charmPts[3][2] + L.rMedallion * 0.42];
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.005 * S],
            [L.rMedallion * 0.92, -0.005 * S],
            [L.rMedallion, -0.002 * S],
            [L.rMedallion, 0.002 * S],
            [L.rMedallion * 0.92, 0.005 * S],
            [0, 0.005 * S]
        ], 18));
        const medMesh = markNamedPart(makeMesh('charm_brass_medallion', medGeo, matHardware));
        medMesh.position.set(medPos[0], medPos[1], medPos[2]);
        animGroup.add(medMesh);
        medGeo.dispose();

        const bailGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0.004 * S, -0.004 * S], [0.008 * S, -0.003 * S], [0.008 * S, 0.003 * S], [0.004 * S, 0.004 * S]
        ], 10));
        const bail = makeMesh('charm_medallion_bail', bailGeo, matHardware);
        bail.position.set(charmPts[3][0], charmRestY + 0.001 * S, charmPts[3][2]);
        bail.rotation.z = Math.PI * 0.5;
        animGroup.add(bail);
        bailGeo.dispose();

        mountSurfaceDecal('charm_medallion_engraving', medMesh, matMedallionDecal, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
            face: '+y',
            shape: 'circle',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto'
        });
    }

    // ---- 7. Sockets & Analytical Colliders ----
    addSocket('pickup_center', animGroup, [0, L.guruY, L.loopCenterZ + 0.02 * S], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_prayer_beads_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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