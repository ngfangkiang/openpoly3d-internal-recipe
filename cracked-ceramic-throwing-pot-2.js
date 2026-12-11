// Asset: cracked_ceramic_throwing_pot | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi glazed ceramic throwing pot with glowing kintsugi/ember cracks, bronze repair staples, optional hemp rope harness, and 3 closure silhouettes.
export const meta = {
    id: 'cracked_ceramic_throwing_pot',
    name: 'Cracked Ceramic Throwing Pot',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'throwable_consumable', 'alchemical_vessel'],
    sceneTags: ['pot', 'ceramic', 'throwing_pot', 'cracked', 'alchemy', 'consumable', 'loot', 'pickup', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'terracotta', options: ['terracotta', 'celadon', 'obsidian_kintsugi'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bellyWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.22, step: 0.05 },
        hasRopeHarness: { type: 'boolean', group: 'structure', default: true },
        lidStyle: { type: 'select', group: 'structure', default: 'cork_fuse', options: ['cork_fuse', 'wax_sealed', 'open_ember'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Terracotta Fire Pot', values: { glazeStyle: 'terracotta', accentColor: '', bellyWidth: 1.0, hasRopeHarness: true, lidStyle: 'cork_fuse', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Wax Pot', values: { glazeStyle: 'terracotta', accentColor: '', bellyWidth: 0.85, hasRopeHarness: false, lidStyle: 'wax_sealed', nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Kintsugi Urn', values: { glazeStyle: 'obsidian_kintsugi', accentColor: '', bellyWidth: 1.20, hasRopeHarness: true, lidStyle: 'cork_fuse', nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Ignited Ember Pot', values: { glazeStyle: 'obsidian_kintsugi', accentColor: '#FF7A1A', bellyWidth: 1.05, hasRopeHarness: true, lidStyle: 'open_ember', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Celadon Oil Flask', values: { glazeStyle: 'celadon', accentColor: '#00E5FF', bellyWidth: 0.92, hasRopeHarness: false, lidStyle: 'open_ember', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['alchemical_fire_bomb', 'cracked_oil_jar', 'leather_thrower_pouch', 'golden_elixir_flask'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['terracotta', 'celadon', 'obsidian_kintsugi'], 'terracotta');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bellyWidth = clamp(options.bellyWidth, 0.85, 1.22, 1.0);
    const hasRopeHarness = options.hasRopeHarness !== undefined ? Boolean(options.hasRopeHarness) : true;
    const lidStyle = pick(options.lidStyle, ['cork_fuse', 'wax_sealed', 'open_ember'], 'cork_fuse');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, bellyWidth, hasRopeHarness, lidStyle, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'rare'
    });

    const PALETTES = {
        terracotta: {
            ceramic: '#B85D3B', clayRaw: '#8D4930', rope: '#C9A875', cork: '#9C6B3F',
            metal: '#B98A42', cloth: '#C93B4B', wax: '#A82634', glow: '#FF8A1F'
        },
        celadon: {
            ceramic: '#6A9E8E', clayRaw: '#7B7468', rope: '#C4B38A', cork: '#8F643E',
            metal: '#C8A558', cloth: '#2F6FD6', wax: '#2759A8', glow: '#00E5FF'
        },
        obsidian_kintsugi: {
            ceramic: '#363A42', clayRaw: '#262930', rope: '#A88E68', cork: '#6E4A2E',
            metal: '#D9A74A', cloth: '#B83A4B', wax: '#D9A74A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.terracotta;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        bodyH: 0.27 * S,
        neckH: 0.068 * S,
        lipY: 0.338 * S,
        rFoot: 0.086 * bellyWidth * S,
        rBelly: 0.148 * bellyWidth * S,
        rNeck: 0.062 * S,
        rLip: 0.078 * S,
        medallionY: 0.145 * S,
        rMedallion: 0.036 * S
    });

    const matCeramic = makeMat('mat_pot_ceramic', 'primary_surface', {
        color: pal.ceramic, roughness: 0.36, metalness: 0.04,
        clearcoat: 0.35, clearcoatRoughness: 0.24, weathering: roleProfile.weatheringPreset
    });
    const matClayRaw = makeMat('mat_pot_clay_raw', 'stone_mineral', {
        color: pal.clayRaw, roughness: 0.88, metalness: 0.02, microKind: 'stone'
    });
    const matRope = makeMat('mat_pot_rope', 'secondary_trim', {
        color: pal.rope, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
    });
    const matCork = makeMat('mat_pot_cork', 'wood_natural', {
        color: pal.cork, roughness: 0.84, metalness: 0.0, microKind: 'cork'
    });
    const matMetal = makeMat('mat_pot_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCloth = makeMat('mat_pot_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matWax = makeMat('mat_pot_wax', 'secondary_trim', {
        color: pal.wax, roughness: 0.42, metalness: 0.04
    });
    const matEmber = makeMat('mat_pot_ember', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.terracotta;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pot_ceramic) matByName.mat_pot_ceramic.color.set(p.ceramic);
        if (matByName.mat_pot_clay_raw) matByName.mat_pot_clay_raw.color.set(p.clayRaw);
        if (matByName.mat_pot_rope) matByName.mat_pot_rope.color.set(p.rope);
        if (matByName.mat_pot_cork) matByName.mat_pot_cork.color.set(p.cork);
        if (matByName.mat_pot_metal) matByName.mat_pot_metal.color.set(p.metal);
        if (matByName.mat_pot_cloth) matByName.mat_pot_cloth.color.set(p.cloth);
        if (matByName.mat_pot_wax) matByName.mat_pot_wax.color.set(p.wax);
        if (matByName.mat_pot_ember) {
            matByName.mat_pot_ember.color.set(g);
            setDayEmissive(matByName.mat_pot_ember, g, 0.38);
            setNightEmissive(matByName.mat_pot_ember, g, 1.55);
        }
    });

    const evalPotR = (y) => {
        if (y <= 0.020 * S) return L.rFoot;
        if (y <= L.bodyH) {
            const u = (y - 0.020 * S) / (L.bodyH - 0.020 * S);
            const s = Math.sin(u * Math.PI);
            const base = L.rFoot + (L.rNeck - L.rFoot) * u;
            return base + (L.rBelly - Math.max(L.rFoot, L.rNeck) * 0.85) * Math.pow(s, 0.82);
        }
        const v = Math.max(0, Math.min(1, (y - L.bodyH) / L.neckH));
        return L.rNeck + (L.rLip - L.rNeck) * Math.pow(v, 1.6);
    };

    const bodyProfile = [[0, 0.012 * S], [L.rFoot * 0.94, 0.012 * S]];
    const bodySteps = 14;
    for (let i = 0; i <= bodySteps; i++) {
        const y = 0.020 * S + (i / bodySteps) * (L.bodyH - 0.020 * S);
        bodyProfile.push([evalPotR(y), y]);
    }
    bodyProfile.push([L.rNeck * 1.02, L.bodyH + L.neckH * 0.45]);
    bodyProfile.push([L.rLip * 0.96, L.lipY - 0.010 * S]);
    bodyProfile.push([L.rLip * 0.78, L.lipY]);
    bodyProfile.push([L.rNeck * 0.74, L.bodyH + L.neckH * 0.35]);
    bodyProfile.push([0, L.bodyH + L.neckH * 0.32]);

    const bodyGeo = makeLatheProfile(bodyProfile, 22);
    const potBodyMesh = markNamedPart(makeMesh('pot_ceramic_body', bodyGeo, matCeramic));
    animGroup.add(potBodyMesh);
    bodyGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rFoot * 1.04, 0], [L.rFoot * 1.08, 0.012 * S],
        [L.rFoot * 1.00, 0.026 * S], [0, 0.026 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('pot_foot_ring', footGeo, matClayRaw)));
    footGeo.dispose();

    const shoulderY = L.bodyH - 0.010 * S;
    const rShoulder = evalPotR(shoulderY);
    const shoulderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rShoulder * 0.92, shoulderY - 0.014 * S],
        [rShoulder + 0.012 * S, shoulderY - 0.004 * S],
        [rShoulder + 0.012 * S, shoulderY + 0.010 * S],
        [L.rNeck * 0.98, shoulderY + 0.018 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('pot_shoulder_collar', shoulderGeo, matClayRaw)));
    shoulderGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rLip * 0.74, L.lipY - 0.016 * S],
        [L.rLip * 1.08, L.lipY - 0.014 * S],
        [L.rLip * 1.12, L.lipY - 0.002 * S],
        [L.rLip * 1.02, L.lipY + 0.010 * S],
        [L.rLip * 0.74, L.lipY + 0.006 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('pot_lip_rim', lipGeo, matCeramic)));
    lipGeo.dispose();

    const crackPaths = [
        [[0.04, 0.24], [0.22, 0.19], [0.16, 0.14], [0.36, 0.09], [0.28, 0.045]],
        [[-0.30, 0.25], [-0.48, 0.20], [-0.42, 0.14], [-0.62, 0.08]],
        [[1.45, 0.245], [1.62, 0.18], [1.52, 0.125], [1.74, 0.06]],
        [[2.85, 0.24], [3.08, 0.185], [2.95, 0.13], [3.18, 0.065]],
        [[-1.78, 0.23], [-1.96, 0.17], [-1.85, 0.115], [-2.05, 0.055]]
    ];
    for (let ci = 0; ci < crackPaths.length; ci++) {
        const pts = crackPaths[ci].map(([ang, yRaw]) => {
            const y = yRaw * S;
            const r = evalPotR(y) + 0.0028 * S;
            return [Math.sin(ang) * r, y, Math.cos(ang) * r];
        });
        const veinGeo = makeTaperedTube(pts, [0.0042 * S, 0.0056 * S, 0.0048 * S, 0.0028 * S], 12, 6, { profile: 'd_trim' });
        animGroup.add(markNamedPart(makeMesh(`pot_crack_vein_${ci + 1}`, veinGeo, matEmber, false)));
        veinGeo.dispose();
    }

    const stapleAnchors = [
        [0.19, 0.165, 0.35], [-0.45, 0.17, -0.30], [1.57, 0.155, 0.25],
        [3.02, 0.158, -0.25], [-1.90, 0.142, 0.30], [0.32, 0.072, -0.20]
    ];
    for (let si = 0; si < stapleAnchors.length; si++) {
        const [ang, yRaw, tilt] = stapleAnchors[si];
        const y = yRaw * S;
        const halfSpan = 0.018 * S;
        const aL = ang - 0.12;
        const aR = ang + 0.12;
        const rIn = evalPotR(y) - 0.008 * S;
        const rOut = evalPotR(y) + 0.008 * S;
        const dy = Math.sin(tilt) * halfSpan * 0.5;
        const sPts = [
            [Math.sin(aL) * rIn, y - dy, Math.cos(aL) * rIn],
            [Math.sin(aL) * rOut, y - dy, Math.cos(aL) * rOut],
            [Math.sin(aR) * rOut, y + dy, Math.cos(aR) * rOut],
            [Math.sin(aR) * rIn, y + dy, Math.cos(aR) * rIn]
        ];
        const stapleGeo = makeTaperedTube(sPts, 0.0042 * S, 8, 6, { profile: 'round' });
        animGroup.add(makeMesh(`pot_mend_staple_${si + 1}`, stapleGeo, matMetal));
        stapleGeo.dispose();
    }

    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rMedallion * 1.06, 0], [L.rMedallion * 1.02, 0.012 * S],
        [L.rMedallion * 0.92, 0.016 * S], [0, 0.016 * S]
    ], 16));
    medGeo.rotateX(Math.PI * 0.5);
    const medMesh = markNamedPart(makeMesh('pot_front_medallion', medGeo, matWax));
    medMesh.position.set(0, L.medallionY, evalPotR(L.medallionY) - 0.005 * S);
    animGroup.add(medMesh);
    medGeo.dispose();

    const matEmblemDecal = makeCanvasDecal('mat_pot_emblem_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5;
        ctx2d.strokeStyle = '#FFF6E5';
        ctx2d.lineWidth = w * 0.055;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.fillStyle = '#FFD166';
        ctx2d.beginPath();
        ctx2d.moveTo(cx, h * 0.19);
        ctx2d.quadraticCurveTo(w * 0.72, h * 0.48, cx, h * 0.78);
        ctx2d.quadraticCurveTo(w * 0.28, h * 0.48, cx, h * 0.19);
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(cx, h * 0.56, w * 0.09, 0, Math.PI * 2);
        ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.15 });
    mountSurfaceDecal('pot_emblem_decal', medMesh, matEmblemDecal, [L.rMedallion * 1.62, L.rMedallion * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.lipY + 0.025 * S, 0], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));

    if (lidStyle === 'cork_fuse') {
        const corkGeo = makeLatheProfile([
            [0, 0], [L.rNeck * 0.78, 0], [L.rNeck * 0.96, 0.052 * S],
            [L.rNeck * 0.88, 0.064 * S], [0, 0.066 * S]
        ], 14);
        const corkMesh = markNamedPart(makeMesh('pot_cork_stopper', corkGeo, matCork));
        corkMesh.position.set(0, L.lipY - 0.022 * S, 0);
        corkMesh.rotation.set(0.05, 0, -0.06);
        animGroup.add(corkMesh);
        corkGeo.dispose();

        const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rNeck * 0.96, L.bodyH + 0.012 * S], [L.rNeck * 1.24, L.bodyH + 0.016 * S],
            [L.rNeck * 1.24, L.bodyH + 0.036 * S], [L.rNeck * 0.96, L.bodyH + 0.040 * S]
        ], 16));
        animGroup.add(makeMesh('pot_neck_ferrule', ferruleGeo, matMetal));
        ferruleGeo.dispose();

        const fusePts = [
            [0, L.lipY + 0.032 * S, 0],
            [0.014 * S, L.lipY + 0.072 * S, 0.010 * S],
            [0.042 * S, L.lipY + 0.096 * S, 0.026 * S],
            [0.066 * S, L.lipY + 0.088 * S, 0.034 * S]
        ];
        const fuseGeo = makeTaperedTube(fusePts, [0.0085 * S, 0.0075 * S, 0.0068 * S, 0.0055 * S], 14, 7, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('pot_fuse_cord', fuseGeo, matRope)));
        fuseGeo.dispose();

        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
        const sparkMesh = markNamedPart(makeMesh('pot_fuse_spark', sparkGeo, matEmber, false));
        sparkMesh.position.set(0.066 * S, 0.063 * S, 0.034 * S);
        corePivot.add(sparkMesh);
        sparkGeo.dispose();
    } else if (lidStyle === 'wax_sealed') {
        const capGeo = makeLatheProfile([
            [0, L.lipY + 0.022 * S], [L.rLip * 1.04, L.lipY + 0.014 * S],
            [L.rLip * 1.18, L.lipY - 0.010 * S], [L.rNeck * 1.22, L.bodyH + 0.008 * S],
            [L.rNeck * 0.94, L.bodyH + 0.008 * S], [0, L.bodyH + 0.020 * S]
        ], 18);
        animGroup.add(markNamedPart(makeMesh('pot_cloth_cap', capGeo, matCloth)));
        capGeo.dispose();

        const tiePts = [];
        for (let k = 0; k <= 16; k++) {
            const a = (k / 16) * Math.PI * 2;
            const r = L.rNeck * 1.20;
            tiePts.push([Math.cos(a) * r, L.bodyH + 0.022 * S, Math.sin(a) * r]);
        }
        const tieGeo = makeTaperedTube(tiePts, 0.007 * S, 18, 6, { closed: true });
        animGroup.add(makeMesh('pot_twine_tie', tieGeo, matRope));
        tieGeo.dispose();

        const waxCapGeo = makeSmoothBlob(0.056 * S, { wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.0, scaleX: 1.08, scaleY: 0.36, scaleZ: 1.08, seed: 11 });
        const waxCap = markNamedPart(makeMesh('pot_wax_cap', waxCapGeo, matWax));
        waxCap.position.set(0, L.lipY + 0.020 * S, 0);
        animGroup.add(waxCap);
        waxCapGeo.dispose();

        const dripGeo = makeSmoothBlob(0.014 * S, { wSeg: 8, hSeg: 8, amp: 0.1, scaleX: 0.85, scaleY: 1.85, scaleZ: 0.85, seed: 23 });
        for (const [di, ang] of [[1, 0.4], [2, 2.3], [3, -1.7]]) {
            const drip = makeMesh(`pot_wax_drip_${di}`, dripGeo, matWax);
            drip.position.set(Math.sin(ang) * L.rLip * 1.08, L.lipY - 0.008 * S, Math.cos(ang) * L.rLip * 1.08);
            animGroup.add(drip);
        }
        dripGeo.dispose();
    } else {
        const coreBedGeo = makeLatheProfile([
            [0, L.bodyH + 0.014 * S], [L.rNeck * 0.84, L.bodyH + 0.014 * S],
            [L.rNeck * 0.78, L.lipY - 0.002 * S], [0, L.lipY + 0.008 * S]
        ], 16);
        animGroup.add(markNamedPart(makeMesh('pot_ember_core', coreBedGeo, matEmber, false)));
        coreBedGeo.dispose();

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0));
        for (const [ei, ex, ey, ez, es, er] of [
            [1, 0.0, 0.008, 0.0, 1.15, 0.12],
            [2, 0.024, -0.006, 0.014, 0.78, -0.35],
            [3, -0.022, -0.008, -0.016, 0.82, 0.28]
        ]) {
            const sh = makeMesh(`pot_ember_shard_${ei}`, shardGeo, matEmber, false);
            sh.position.set(ex * S, ey * S, ez * S);
            sh.scale.set(es * 0.78, es * 1.35, es * 0.78);
            sh.rotation.set(er, ei * 1.1, -er * 0.8);
            corePivot.add(sh);
        }
        shardGeo.dispose();
    }

    if (hasRopeHarness) {
        const ringYs = [0.048 * S, L.bodyH - 0.018 * S];
        for (let ri = 0; ri < ringYs.length; ri++) {
            const ry = ringYs[ri];
            const rr = evalPotR(ry) + 0.0085 * S;
            const ringPts = [];
            for (let k = 0; k <= 20; k++) {
                const a = (k / 20) * Math.PI * 2;
                ringPts.push([Math.cos(a) * rr, ry, Math.sin(a) * rr]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.008 * S, 22, 6, { closed: true });
            animGroup.add(markNamedPart(makeMesh(`pot_rope_ring_${ri === 0 ? 'bot' : 'top'}`, ringGeo, matRope)));
            ringGeo.dispose();
        }

        for (let si = 0; si < 4; si++) {
            const ang = (si * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), sn = Math.sin(ang);
            const strandPts = [];
            for (let k = 0; k <= 8; k++) {
                const y = 0.044 * S + (k / 8) * (L.bodyH - 0.058 * S);
                const r = evalPotR(y) + 0.010 * S;
                strandPts.push([c * r, y, sn * r]);
            }
            const strandGeo = makeTaperedTube(strandPts, 0.0072 * S, 12, 6, { profile: 'round' });
            animGroup.add(makeMesh(`pot_rope_strand_${si + 1}`, strandGeo, matRope));
            strandGeo.dispose();
        }

        const slingY = L.bodyH - 0.014 * S;
        const rSling = evalPotR(slingY) + 0.006 * S;
        const slingPts = [
            [-rSling * 0.96, slingY, -0.022 * S],
            [-rSling - 0.048 * S, slingY + 0.026 * S, -0.046 * S],
            [-rSling - 0.062 * S, slingY - 0.026 * S, -0.052 * S],
            [-rSling * 0.96, slingY - 0.042 * S, -0.022 * S]
        ];
        const slingGeo = makeTaperedTube(slingPts, 0.0075 * S, 14, 6, { profile: 'round' });
        animGroup.add(markNamedPart(makeMesh('pot_throw_sling', slingGeo, matRope)));
        slingGeo.dispose();

        const beadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.036 * S, 0.026 * S, 0.009 * S, 2, 2.4));
        const beadMesh = makeMesh('pot_toggle_bead', beadGeo, matCork);
        beadMesh.position.set(-rSling - 0.054 * S, slingY, -0.048 * S);
        beadMesh.rotation.set(0.18, 0.25, -0.32);
        animGroup.add(beadMesh);
        beadGeo.dispose();

        const tagZ = Math.max(L.rBelly, evalPotR(L.bodyH * 0.65)) + 0.016 * S;
        const tagY = L.bodyH * 0.72;
        const tagLinkPts = [
            [0.036 * S, L.bodyH - 0.016 * S, evalPotR(L.bodyH - 0.016 * S) + 0.004 * S],
            [0.054 * S, tagY + 0.032 * S, tagZ * 0.88],
            [0.064 * S, tagY + 0.014 * S, tagZ * 0.78]
        ];
        const tagLinkGeo = makeTaperedTube(tagLinkPts, 0.0042 * S, 8, 5);
        animGroup.add(makeMesh('pot_tag_cord', tagLinkGeo, matRope));
        tagLinkGeo.dispose();

        const tagGeo = makeRoundedBox(0.034 * S, 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.4);
        const tagMesh = markNamedPart(makeMesh('pot_charm_tag', tagGeo, matCloth));
        tagMesh.position.set(0.068 * S, tagY - 0.008 * S, tagZ * 0.76);
        tagMesh.rotation.set(-0.08, 0.42, -0.14);
        animGroup.add(tagMesh);
        tagGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.bodyH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_throwing_pot_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}