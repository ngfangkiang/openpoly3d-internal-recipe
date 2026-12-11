// Asset: engraved_rebel_pendant_tag | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Engraved Rebel Pendant Tag — chamfered octagonal rebel dog-tag relic on iron-and-leather display cradle with braided lanyard & skinned tassel.

export const meta = {
    id: 'engraved_rebel_pendant_tag',
    name: 'Engraved Rebel Pendant Tag',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'quest_relic', 'faction_emblem'],
    sceneTags: ['pendant', 'tag', 'rebel', 'engraved', 'relic', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        edition: { type: 'select', group: 'style', default: 'crimson_rebel', options: ['crimson_rebel', 'iron_vanguard', 'gilded_insurgent'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        tagWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 },
        hasSecondaryTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Rebel Tag', values: { edition: 'crimson_rebel', accentColor: '', tagWidth: 1.0, hasSecondaryTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Minimal Field Tag', values: { edition: 'iron_vanguard', accentColor: '', tagWidth: 0.85, hasSecondaryTag: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Gilded Insurgent Relic', values: { edition: 'gilded_insurgent', accentColor: '', tagWidth: 1.18, hasSecondaryTag: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Signal Beacon Night', values: { edition: 'crimson_rebel', accentColor: '#FF3B6B', tagWidth: 1.02, hasSecondaryTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Vanguard Wide Plate', values: { edition: 'iron_vanguard', accentColor: '#00E5FF', tagWidth: 1.12, hasSecondaryTag: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['rebel_signal_flare_canister', 'scuffed_faction_compass', 'patched_insurgent_satchel', 'forged_rebel_signet_ring'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        mountPivotAtLocal, makeBonePivot, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const edition = pick(options.edition, ['crimson_rebel', 'iron_vanguard', 'gilded_insurgent'], 'crimson_rebel');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const tagWidth = clamp(options.tagWidth, 0.85, 1.20, 1.0);
    const hasSecondaryTag = options.hasSecondaryTag !== undefined ? Boolean(options.hasSecondaryTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ edition, accentColor, tagWidth, hasSecondaryTag, nightMode, scale: S });

    const rarityMap = { iron_vanguard: 'rare', crimson_rebel: 'epic', gilded_insurgent: 'legendary' };
    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: 'loot_pickup', sceneTags: meta.sceneTags, rarity: rarityMap[edition] || 'epic'
    });

    const PALETTES = {
        crimson_rebel: {
            steel: '#7B8490', brass: '#D4A24C', iron: '#343B44',
            leather: '#5A3A22', cloth: '#C93B4B', core: '#FF3B6B', ink: '#FFF6E5'
        },
        iron_vanguard: {
            steel: '#94A1B0', brass: '#B8C4D0', iron: '#2C323A',
            leather: '#4B3629', cloth: '#2F6FD6', core: '#00E5FF', ink: '#EAF4FF'
        },
        gilded_insurgent: {
            steel: '#5A606B', brass: '#E2B44F', iron: '#3A322C',
            leather: '#6B4226', cloth: '#B8333E', core: '#FF9E2C', ink: '#FFF4D6'
        }
    };
    const pal = PALETTES[edition] || PALETTES.crimson_rebel;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        rBase: 0.138 * S,
        plinthH: 0.040 * S,
        cradleH: 0.052 * S,
        tagW: 0.168 * tagWidth * S,
        tagH: 0.268 * S,
        tagD: 0.028 * S,
        tagBotY: 0.068 * S,
        tagCenterY: 0.068 * S + 0.134 * S,
        tagTopY: 0.068 * S + 0.268 * S,
        rBail: 0.028 * S,
        rCord: 0.011 * S,
        rRivet: 0.0085 * S,
        rCore: 0.026 * S,
        rRing: 0.018 * S,
        hasSecondaryTag
    });

    const matSteel = makeMat('mat_tag_steel', 'primary_surface', {
        color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
        microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
    });
    const matBrass = makeMat('mat_tag_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
        weathering: 'subtle'
    });
    const matIron = makeMat('mat_tag_iron', 'secondary_trim', {
        color: pal.iron, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.76,
        microKind: 'metal'
    });
    const matLeather = makeMat('mat_cord_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.76, metalness: 0.02,
        microKind: 'leather'
    });
    const matCloth = makeMat('mat_rebel_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.0,
        microKind: 'cloth_fold', side: THREE.DoubleSide
    });
    const matCore = makeMat('mat_core_gem', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matDecalFront = makeCanvasDecal('mat_decal_front', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.strokeStyle = 'rgba(20,24,30,0.65)';
        ctx.lineWidth = 4;
        ctx.strokeRect(36, 36, w - 72, h - 72);

        const cx = w * 0.5;
        const cy = h * 0.40;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = 7;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const r0 = i % 2 === 0 ? 52 : 58;
            const r1 = i % 2 === 0 ? 118 : 88;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
            ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(0, 0, 74, 0, Math.PI * 2);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = 'rgba(24,28,34,0.82)';
        ctx.fillRect(54, h * 0.67, w - 108, 46);
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 34px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('RBL-09 // FREE', w * 0.5, h * 0.67 + 24, w - 128);

        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 22px monospace';
        ctx.fillText('SECTOR VII · REBEL', w * 0.5, h * 0.83, w - 110);

        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(64, h * 0.20);
        ctx.lineTo(132, h * 0.28);
        ctx.moveTo(w - 72, h * 0.58);
        ctx.lineTo(w - 118, h * 0.63);
        ctx.stroke();
    }, {
        width: 512, height: 512, roughness: 0.42, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    const matDecalBack = makeCanvasDecal('mat_decal_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(212,162,76,0.80)';
        ctx.lineWidth = 8;
        ctx.strokeRect(28, 28, w - 56, h - 56);

        ctx.fillStyle = 'rgba(20,24,30,0.80)';
        ctx.fillRect(62, 68, w - 124, 54);
        ctx.fillStyle = pal.ink;
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ID #094-DELTA', w * 0.5, 95, w - 144);

        ctx.strokeStyle = pal.ink;
        ctx.lineWidth = 5;
        for (let i = 0; i < 5; i++) {
            const x = 136 + i * 22;
            ctx.beginPath();
            ctx.moveTo(x, 162);
            ctx.lineTo(x - 6, 224);
            ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(122, 206);
        ctx.lineTo(240, 174);
        ctx.stroke();

        ctx.fillStyle = pal.brass;
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText('UNBROKEN', w * 0.5, 390, w - 120);
        ctx.font = '20px monospace';
        ctx.fillText('FORGED IN EXILE', w * 0.5, 428, w - 120);
    }, {
        width: 512, height: 512, roughness: 0.48, metalness: 0.20,
        dayEmissive: pal.brass, dayEmissiveIntensity: 0.04,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.30, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.edition] || PALETTES.crimson_rebel;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_tag_steel) matByName.mat_tag_steel.color.set(p.steel);
        if (matByName.mat_tag_brass) matByName.mat_tag_brass.color.set(p.brass);
        if (matByName.mat_tag_iron) matByName.mat_tag_iron.color.set(p.iron);
        if (matByName.mat_cord_leather) matByName.mat_cord_leather.color.set(p.leather);
        if (matByName.mat_rebel_cloth) matByName.mat_rebel_cloth.color.set(p.cloth);
        if (matByName.mat_core_gem) {
            matByName.mat_core_gem.color.set(c);
            setDayEmissive(matByName.mat_core_gem, c, 0.30);
            setNightEmissive(matByName.mat_core_gem, c, 1.55);
        }
        if (matByName.mat_decal_front) {
            setDayEmissive(matByName.mat_decal_front, c, 0.08);
            setNightEmissive(matByName.mat_decal_front, c, 0.55);
        }
        if (matByName.mat_decal_back) {
            setDayEmissive(matByName.mat_decal_back, p.brass, 0.04);
            setNightEmissive(matByName.mat_decal_back, c, 0.30);
        }
    });

    // ---- 1. Grounded Leather & Iron Rebel Display Plinth ----
    const plinthGeo = makeLatheProfile([
        [0, 0], [L.rBase, 0], [L.rBase * 0.98, L.plinthH * 0.38],
        [L.rBase * 0.88, L.plinthH * 0.72], [L.rBase * 0.82, L.plinthH], [0, L.plinthH]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('pendant_plinth_base', plinthGeo, matLeather)));
    plinthGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0.004 * S], [L.rBase * 1.03, 0.004 * S], [L.rBase * 1.04, L.plinthH * 0.44],
        [L.rBase * 0.96, L.plinthH * 0.54], [L.rBase * 0.88, L.plinthH * 0.54], [0, L.plinthH * 0.42]
    ], 16));
    animGroup.add(makeMesh('pendant_plinth_iron_rim', rimGeo, matIron));
    rimGeo.dispose();

    const baseStudGeo = new THREE.SphereGeometry(L.rRivet * 1.05, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`plinth_rim_stud_${i + 1}`, baseStudGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rBase * 1.01, L.plinthH * 0.28, Math.sin(a) * L.rBase * 1.01);
        animGroup.add(stud);
    }
    baseStudGeo.dispose();

    // Coiled braided leather lanyard resting atop the plinth
    const coilPts = [];
    for (let i = 0; i <= 20; i++) {
        const t = i / 20;
        const ang = t * Math.PI * 2.15 - Math.PI * 0.55;
        const r = L.rBase * (0.72 - 0.14 * t);
        const y = L.plinthH + L.rCord * 0.65 + Math.sin(t * Math.PI) * 0.004 * S;
        coilPts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
    }
    const coilGeo = makeTaperedTube(coilPts, L.rCord, 24, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('pendant_coiled_cord', coilGeo, matLeather)));
    coilGeo.dispose();

    // Forged iron twin-prong cradle holding the pendant securely above the plinth
    const cradleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW * 0.66, 0.026 * S, 0.056 * S, 0.006 * S, 2, 2.4));
    const cradleBar = makeMesh('pendant_cradle_saddle', cradleBarGeo, matIron);
    cradleBar.position.set(0, L.plinthH + 0.022 * S, 0);
    animGroup.add(cradleBar);
    cradleBarGeo.dispose();

    for (const [idx, sx] of [-1, 1].entries()) {
        const xPos = sx * L.tagW * 0.26;
        const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.cradleH, 0.054 * S, 0.005 * S, 2, 2.3));
        const prong = makeMesh(`pendant_cradle_prong_${idx + 1}`, prongGeo, matIron);
        prong.position.set(xPos, L.plinthH + L.cradleH * 0.52, 0);
        animGroup.add(prong);
        prongGeo.dispose();
    }

    // ---- 2. Primary Chamfered Octagonal Engraved Rebel Pendant Tag ----
    const hw = L.tagW * 0.5;
    const hh = L.tagH * 0.5;
    const ch = 0.030 * S;
    const notch = 0.016 * S;
    const tagPts = [
        [-hw + ch, hh],
        [hw - ch, hh],
        [hw, hh - ch],
        [hw, -hh + ch + notch],
        [hw - notch, -hh + ch],
        [hw - ch, -hh],
        [-hw + ch, -hh],
        [-hw, -hh + ch],
        [-hw, hh - ch]
    ];
    const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, L.tagD, 0.006 * S, {
        bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14
    }));
    tagGeo.computeBoundingBox();
    const tagCenterZ = (tagGeo.boundingBox.min.z + tagGeo.boundingBox.max.z) * 0.5;
    tagGeo.translate(0, 0, -tagCenterZ);
    const tagMesh = markNamedPart(makeMesh('rebel_pendant_plate', tagGeo, matSteel));
    tagMesh.position.set(0, L.tagCenterY, 0);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    // Raised brass perimeter bumper frame (inset slightly from outer bevel, proud of face)
    const rimBarThick = 0.010 * S;
    const rimBarDepth = L.tagD + 0.008 * S;
    for (const [idx, sy] of [-1, 1].entries()) {
        const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW * 0.64, rimBarThick, rimBarDepth, 0.003 * S, 1, 2.3));
        const cap = makeMesh(`pendant_edge_clamp_${idx + 1}`, capGeo, matBrass);
        cap.position.set(0, L.tagCenterY + sy * (hh - 0.004 * S), 0);
        animGroup.add(cap);
        capGeo.dispose();
    }

    // Front & back engraved decals cleanly conformed on outer faces
    mountSurfaceDecal('rebel_emblem_front_decal', tagMesh, matDecalFront, [L.tagW * 0.80, L.tagH * 0.82], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });
    mountSurfaceDecal('rebel_serial_back_decal', tagMesh, matDecalBack, [L.tagW * 0.78, L.tagH * 0.80], {
        face: '-z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    // Back-face forged reinforcement spine bar (intentional back-3/4 silhouette detail)
    const backSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tagW * 0.22, L.tagH * 0.62, 0.012 * S, 0.004 * S, 2, 2.4));
    const backSpine = makeMesh('pendant_back_spine', backSpineGeo, matIron);
    backSpine.position.set(0, L.tagCenterY, -(L.tagD * 0.5 + 0.004 * S));
    animGroup.add(backSpine);
    backSpineGeo.dispose();

    // 4 chunky corner brass rivets piercing front-to-back
    const rivetGeo = makeLatheProfile([
        [0, -0.006 * S], [L.rRivet, -0.006 * S], [L.rRivet, 0.002 * S], [L.rRivet * 0.62, 0.006 * S], [0, 0.006 * S]
    ], 8);
    rivetGeo.rotateX(Math.PI * 0.5);
    for (const [idx, [rx, ry]] of [
        [-hw + 0.024 * S, hh - 0.026 * S],
        [hw - 0.024 * S, hh - 0.026 * S],
        [-hw + 0.024 * S, -hh + 0.026 * S],
        [hw - 0.026 * S, -hh + 0.032 * S]
    ].entries()) {
        const rivF = makeMesh(`pendant_rivet_front_${idx + 1}`, rivetGeo, matBrass);
        rivF.position.set(rx, L.tagCenterY + ry, L.tagD * 0.5 + 0.003 * S);
        animGroup.add(rivF);
        const rivB = makeMesh(`pendant_rivet_back_${idx + 1}`, rivetGeo, matBrass);
        rivB.position.set(rx, L.tagCenterY + ry, -(L.tagD * 0.5 + 0.003 * S));
        rivB.rotation.y = Math.PI;
        animGroup.add(rivB);
    }
    rivetGeo.dispose();

    // ---- 3. Inlaid Rebel Core Crystal on `core_pivot` ----
    const coreY = L.tagCenterY + L.tagH * 0.08;
    const coreBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rCore * 1.38, 0], [L.rCore * 1.46, 0.009 * S],
        [L.rCore * 1.12, 0.015 * S], [L.rCore * 0.92, 0.012 * S], [0, 0.004 * S]
    ], 8));
    coreBezelGeo.rotateX(Math.PI * 0.5);
    const coreBezel = makeMesh('pendant_core_bezel', coreBezelGeo, matBrass);
    coreBezel.position.set(0, coreY, L.tagD * 0.5 + 0.001 * S);
    animGroup.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, coreY, L.tagD * 0.5 + 0.010 * S], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const gemRaw = new THREE.OctahedronGeometry(L.rCore * 0.92, 0);
    gemRaw.scale(1.0, 1.18, 0.58);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRaw), 0.16);
    corePivot.add(markNamedPart(makeMesh('pendant_rebel_core_gem', gemGeo, matCore, false)));
    gemGeo.dispose();

    // ---- 4. Top Forged Bail Shackle, Pin & Arched Leather Lanyard ----
    const bailBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, L.tagD + 0.014 * S, 0.006 * S, 2, 2.3));
    const bailBase = markNamedPart(makeMesh('pendant_bail_collar', bailBaseGeo, matIron));
    bailBase.position.set(0, L.tagTopY + 0.004 * S, 0);
    animGroup.add(bailBase);
    bailBaseGeo.dispose();

    const bailPts = [];
    for (let i = 0; i <= 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        bailPts.push([Math.cos(a) * L.rBail, L.tagTopY + 0.032 * S + Math.sin(a) * L.rBail * 1.05, 0]);
    }
    const bailGeo = bakeConvexEdgeHighlight(makeTaperedTube(bailPts, 0.0085 * S, 18, 8, { profile: 'round', closed: true }));
    animGroup.add(markNamedPart(makeMesh('pendant_bail_ring', bailGeo, matBrass)));
    bailGeo.dispose();

    const pinMesh = makeStrutBetween('pendant_bail_pin',
        [-0.038 * S, L.tagTopY + 0.005 * S, 0],
        [0.038 * S, L.tagTopY + 0.005 * S, 0],
        0.0065 * S, matBrass, { embed: 0.0, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(pinMesh);

    // Thick leather lanyard cord looping cleanly through bail and draping behind the tag to the plinth
    const lanyardPts = [
        [-L.rBase * 0.50, L.plinthH + 0.010 * S, -0.028 * S],
        [-L.tagW * 0.44, L.tagCenterY * 0.85, -0.052 * S],
        [-0.024 * S, L.tagTopY + 0.038 * S, -0.024 * S],
        [0, L.tagTopY + 0.044 * S, 0.004 * S],
        [0.024 * S, L.tagTopY + 0.038 * S, -0.024 * S],
        [L.tagW * 0.44, L.tagCenterY * 0.85, -0.052 * S],
        [L.rBase * 0.50, L.plinthH + 0.010 * S, -0.028 * S]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, L.rCord * 0.95, 24, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('pendant_lanyard_cord', lanyardGeo, matLeather)));
    lanyardGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.024 * S, 0.024 * S, 0.005 * S, 2, 2.3));
    const rearClasp = makeMesh('pendant_lanyard_clasp', claspGeo, matBrass);
    rearClasp.position.set(0, L.tagTopY + 0.034 * S, -0.026 * S);
    animGroup.add(rearClasp);
    claspGeo.dispose();

    // ---- 5. Asymmetric Secondary Mini Dog-Tag & Skinned Rebel Cloth Tassel (Structure Knob) ----
    if (hasSecondaryTag) {
        const ringCenter = [hw * 0.62, L.tagTopY + 0.012 * S, 0.008 * S];
        const ringPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([
                ringCenter[0] + Math.cos(a) * L.rRing,
                ringCenter[1] + Math.sin(a) * L.rRing,
                ringCenter[2] + Math.sin(a) * 0.006 * S
            ]);
        }
        const splitRingGeo = makeTaperedTube(ringPts, 0.0045 * S, 14, 6, { profile: 'round', closed: true });
        animGroup.add(makeMesh('rebel_secondary_ring', splitRingGeo, matBrass));
        splitRingGeo.dispose();

        const miniW = 0.056 * S;
        const miniH = 0.092 * S;
        const miniD = 0.012 * S;
        const miniGeo = bakeConvexEdgeHighlight(makeRoundedBox(miniW, miniH, miniD, 0.005 * S, 2, 2.4));
        const miniTag = markNamedPart(makeMesh('rebel_secondary_mini_tag', miniGeo, matBrass));
        miniTag.position.set(hw + 0.022 * S, L.tagTopY - 0.034 * S, 0.018 * S);
        miniTag.rotation.set(0.06, -0.26, 0.22);
        animGroup.add(miniTag);
        miniGeo.dispose();

        // Brass tassel ferrule + skinned flowing rebel cloth ribbon on opposite side (-X)
        const tasselAnchor = [-hw * 0.68, L.tagTopY + 0.010 * S, -0.010 * S];
        const ferruleGeo = makeLatheProfile([
            [0, -0.014 * S], [0.013 * S, -0.014 * S], [0.011 * S, 0.010 * S], [0, 0.010 * S]
        ], 10);
        const ferrule = makeMesh('rebel_tassel_ferrule', ferruleGeo, matBrass);
        ferrule.position.set(tasselAnchor[0], tasselAnchor[1], tasselAnchor[2]);
        animGroup.add(ferrule);
        ferruleGeo.dispose();

        const tasselPivot = makeBonePivot('tassel_pivot', animGroup, [tasselAnchor[0], tasselAnchor[1] - 0.010 * S, tasselAnchor[2]], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
            axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-25, 25] }
        });
        const tasselRig = makeSkinnedTube('rebel_cloth_tassel', [
            [0, 0, 0],
            [-0.020 * S, -0.055 * S, -0.008 * S],
            [-0.032 * S, -0.118 * S, -0.014 * S],
            [-0.024 * S, -0.175 * S, -0.006 * S]
        ], [0.014 * S, 0.020 * S, 0.024 * S, 0.010 * S], matCloth, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, pinRoot: true,
            profile: 'ribbon', aspect: 0.26, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 8
        });
        tasselRig.mesh.receiveShadow = false;
        markNamedPart(tasselRig.mesh);
        tasselRig.bones.forEach((b) => {
            registerJoint(b, {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ',
                axes: ['x', 'z'], limitsDeg: { x: [-22, 32], z: [-22, 22] }
            });
        });
    }

    addSocket('pickup_center', animGroup, [0, L.tagCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_rebel_pendant_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}