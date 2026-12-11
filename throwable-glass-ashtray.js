// Asset: throwable_glass_ashtray | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | Rig: handheld_showcase | Heavy Cut-Glass Noir Throwable Ashtray

export const meta = {
    id: 'throwable_glass_ashtray',
    name: 'Throwable Glass Ashtray',
    pack: 'detective_mystery_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'tabletop', clearanceRadius: 0.24, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'throwable_distraction', 'breakable_glass'],
    sceneTags: ['ashtray', 'glass', 'throwable', 'noir', 'detective', 'lounge', 'prop', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glassStyle: { type: 'select', group: 'style', default: 'amber_smoke', options: ['amber_smoke', 'emerald_noir', 'crystal_clear', 'cobalt_lounge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowlRadius: { type: 'number', group: 'proportion', default: 0.17, min: 0.13, max: 0.21, step: 0.02 },
        hasBrassTrim: { type: 'boolean', group: 'structure', default: true },
        hasCigarStub: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Noir Lounge Ashtray',
            values: { glassStyle: 'amber_smoke', accentColor: '', bowlRadius: 0.17, hasBrassTrim: true, hasCigarStub: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Pocket Diner Glass',
            values: { glassStyle: 'crystal_clear', accentColor: '', bowlRadius: 0.13, hasBrassTrim: false, hasCigarStub: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Heavy VIP Club Ashtray',
            values: { glassStyle: 'emerald_noir', accentColor: '', bowlRadius: 0.21, hasBrassTrim: true, hasCigarStub: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'After-Hours Smolder',
            values: { glassStyle: 'cobalt_lounge', accentColor: '#FF6B1A', bowlRadius: 0.17, hasBrassTrim: true, hasCigarStub: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Clean Cut-Crystal Dish',
            values: { glassStyle: 'crystal_clear', accentColor: '', bowlRadius: 0.19, hasBrassTrim: false, hasCigarStub: true, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['noir_brass_zippo_lighter', 'vintage_whiskey_tumbler', 'detective_case_file_folder', 'shattered_glass_debris_pile'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, lodSeg, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glassStyle = pick(options.glassStyle, ['amber_smoke', 'emerald_noir', 'crystal_clear', 'cobalt_lounge'], 'amber_smoke');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowlRadius = clamp(options.bowlRadius, 0.13, 0.21, 0.17);
    const hasBrassTrim = options.hasBrassTrim !== undefined ? Boolean(options.hasBrassTrim) : true;
    const hasCigarStub = options.hasCigarStub !== undefined ? Boolean(options.hasCigarStub) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ glassStyle, accentColor, bowlRadius, hasBrassTrim, hasCigarStub, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        amber_smoke: { glass: '#D8A35D', core: '#7C5124', brass: '#D4A24C', ember: '#FF6A1A', plaqueBg: '#2B231D' },
        emerald_noir: { glass: '#6EC89B', core: '#215B44', brass: '#D9AE54', ember: '#FF7B24', plaqueBg: '#1B2D26' },
        crystal_clear: { glass: '#D6F0FF', core: '#7EA5BE', brass: '#B8C4D0', ember: '#FF5E1E', plaqueBg: '#252C36' },
        cobalt_lounge: { glass: '#5FA6F2', core: '#204578', brass: '#D4A24C', ember: '#FF6B1A', plaqueBg: '#1B2436' }
    };
    const pal = PALETTES[glassStyle] || PALETTES.amber_smoke;
    const emberHex = resolveHex(accentColor, pal.ember);

    const rOuter = bowlRadius * S;
    const L = strictLayout({
        S,
        rOuter,
        rBase: rOuter * 0.84,
        rInner: rOuter * 0.72,
        rRimMid: rOuter * 0.86,
        bowlH: 0.088 * S,
        floorY: 0.032 * S,
        rimBotY: 0.068 * S,
        rimThick: 0.024 * S,
        ashTopY: 0.044 * S,
        rCigar: 0.0155 * S
    });

    const matGlass = makeMat('mat_ashtray_glass', 'glass_clear', {
        color: pal.glass,
        roughness: 0.09,
        metalness: 0.14,
        transparent: true,
        opacity: 0.50,
        side: THREE.FrontSide,
        depthWrite: false,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06
    });
    const matCrystalCore = makeMat('mat_ashtray_core', 'secondary_trim', {
        color: pal.core,
        roughness: 0.12,
        metalness: 0.22,
        hdrMetalness: 0.36,
        clearcoat: 0.9,
        clearcoatRoughness: 0.08
    });
    const matBrass = makeMat('mat_ashtray_brass', 'metal_hardware', {
        color: pal.brass,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matAsh = makeMat('mat_ashtray_ash', 'stone_mineral', {
        color: '#636872',
        roughness: 0.90,
        metalness: 0.0,
        microKind: 'stone'
    });
    const matCigar = makeMat('mat_cigar_wrap', 'wood_natural', {
        color: '#6E4726',
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'leather'
    });
    const matCigarBand = makeMat('mat_cigar_band', 'cloth_accent', {
        color: '#B8333F',
        roughness: 0.42,
        metalness: 0.10
    });
    const matMatchWood = makeMat('mat_match_wood', 'wood_natural', {
        color: '#D8B37C',
        roughness: 0.78,
        metalness: 0.0
    });
    const matEmber = makeMat('mat_ember_core', 'emissive_core', {
        color: emberHex,
        roughness: 0.36,
        metalness: 0.0,
        emissive: emberHex,
        emissiveIntensity: nightMode ? 1.85 : 0.45,
        dayEmissive: emberHex,
        dayEmissiveIntensity: 0.45,
        nightEmissive: emberHex,
        nightEmissiveIntensity: 1.85,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_club_crest_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.plaqueBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = Math.max(4, w * 0.025);
        ctx.strokeRect(w * 0.06, h * 0.12, w * 0.88, h * 0.76);
        ctx.fillStyle = pal.brass;
        ctx.font = `700 ${Math.round(h * 0.34)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CLUB NOIR', w * 0.5, h * 0.44, w * 0.76);
        ctx.font = `600 ${Math.round(h * 0.17)}px sans-serif`;
        ctx.fillStyle = '#E6D6B8';
        ctx.fillText('EST. 1948', w * 0.5, h * 0.72, w * 0.72);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glassStyle] || PALETTES.amber_smoke;
        const eHex = rHex(applied.accentColor, p.ember);
        if (matByName.mat_ashtray_glass) matByName.mat_ashtray_glass.color.set(p.glass);
        if (matByName.mat_ashtray_core) matByName.mat_ashtray_core.color.set(p.core);
        if (matByName.mat_ashtray_brass) matByName.mat_ashtray_brass.color.set(p.brass);
        if (matByName.mat_ember_core) {
            matByName.mat_ember_core.color.set(eHex);
            setDayEmissive(matByName.mat_ember_core, eHex, 0.45);
            setNightEmissive(matByName.mat_ember_core, eHex, 1.85);
        }
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0.005 * S],
        [L.rBase * 0.90, 0.005 * S],
        [L.rBase * 0.94, 0.016 * S],
        [L.rInner * 0.96, L.floorY - 0.004 * S],
        [0, L.floorY - 0.004 * S]
    ], lodSeg(16, 12))));
    animGroup.add(markNamedPart(makeMesh('ashtray_crystal_core', coreGeo, matCrystalCore)));
    coreGeo.dispose();

    const bowlGeo = makeLatheProfile([
        [0, 0],
        [L.rBase, 0],
        [L.rBase * 1.03, 0.012 * S],
        [L.rOuter, L.rimBotY * 0.62],
        [L.rOuter * 1.01, L.rimBotY],
        [L.rInner, L.rimBotY],
        [L.rInner * 0.96, L.floorY + 0.004 * S],
        [L.rInner * 0.88, L.floorY],
        [0, L.floorY]
    ], lodSeg(24, 16));
    animGroup.add(markNamedPart(makeMesh('ashtray_glass_bowl', bowlGeo, matGlass, false)));
    bowlGeo.dispose();

    const rimArcCenters = [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5];
    const arcHalfSpan = Math.PI * 0.185;
    for (let i = 0; i < 4; i++) {
        const cAng = rimArcCenters[i];
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const a = cAng - arcHalfSpan + (k / 6) * (arcHalfSpan * 2);
            pts.push([Math.cos(a) * L.rRimMid, L.rimBotY + L.rimThick * 0.45, Math.sin(a) * L.rRimMid]);
        }
        const arcGeo = makeTaperedTube(pts, L.rimThick * 0.58, lodSeg(10, 6), 8, {
            profile: 'd_trim', aspect: 0.85, normalHint: [0, 1, 0], capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh(`ashtray_rim_arc_${i + 1}`, arcGeo, matGlass, false)));
        arcGeo.dispose();
    }

    const fluteGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
        0.022 * S, L.rimBotY * 0.72, 0.014 * S, 0.004 * S, 1, 2.6, 0.86
    )));
    for (let i = 0; i < 8; i++) {
        const ang = (i * 0.25 + 0.125) * Math.PI;
        const flute = makeMesh(`ashtray_cut_flute_${i + 1}`, fluteGeo, matCrystalCore);
        const rFlute = L.rOuter * 0.96;
        flute.position.set(Math.cos(ang) * rFlute, L.rimBotY * 0.44, Math.sin(ang) * rFlute);
        flute.rotation.y = -ang + Math.PI * 0.5;
        flute.rotation.x = -0.14;
        animGroup.add(flute);
    }
    fluteGeo.dispose();

    const ashGeo = makeSmoothBlob(L.rInner * 0.84, {
        wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8),
        amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 0.12, scaleZ: 0.96, seed: 17
    });
    const ashMesh = makeMesh('ashtray_ash_bed', ashGeo, matAsh);
    ashMesh.position.set(0, L.floorY + 0.004 * S, 0);
    animGroup.add(markNamedPart(ashMesh));
    ashGeo.dispose();

    const clodGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 3.0, scaleY: 0.52, seed: 31 });
    for (let i = 0; i < 3; i++) {
        const a = (i * 2.1 + 0.6);
        const dist = L.rInner * (0.28 + i * 0.12);
        const clod = makeMesh(`ashtray_ash_clod_${i + 1}`, clodGeo, matAsh);
        clod.position.set(Math.cos(a) * dist, L.ashTopY - 0.002 * S, Math.sin(a) * dist);
        clod.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI, (rand() - 0.5) * 0.2);
        clod.scale.setScalar(0.85 + i * 0.15);
        animGroup.add(clod);
    }
    clodGeo.dispose();

    if (hasBrassTrim) {
        const baseRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.94, 0.002 * S],
            [L.rBase * 1.06, 0.002 * S],
            [L.rBase * 1.08, 0.014 * S],
            [L.rBase * 1.02, 0.022 * S],
            [L.rBase * 0.94, 0.020 * S]
        ], lodSeg(24, 16)));
        animGroup.add(markNamedPart(makeMesh('ashtray_brass_base_ring', baseRingGeo, matBrass)));
        baseRingGeo.dispose();

        const notchAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
        for (let i = 0; i < 4; i++) {
            const ang = notchAngles[i];
            const c = Math.cos(ang), s = Math.sin(ang);
            const cradlePts = [
                [c * (L.rInner - 0.003 * S), L.rimBotY + 0.004 * S, s * (L.rInner - 0.003 * S)],
                [c * L.rRimMid, L.rimBotY - 0.001 * S, s * L.rRimMid],
                [c * (L.rOuter + 0.006 * S), L.rimBotY + 0.005 * S, s * (L.rOuter + 0.006 * S)]
            ];
            const cradleGeo = bakeConvexEdgeHighlight(makeTaperedTube(cradlePts, 0.0085 * S, 8, 6, {
                profile: 'd_trim', aspect: 0.65, normalHint: [0, 1, 0], capEnds: true
            }));
            animGroup.add(makeMesh(`ashtray_notch_cradle_${i + 1}`, cradleGeo, matBrass));
            cradleGeo.dispose();

            const ribPts = [
                [c * (L.rBase * 1.04), 0.014 * S, s * (L.rBase * 1.04)],
                [c * (L.rOuter + 0.006 * S), L.rimBotY * 0.55, s * (L.rOuter + 0.006 * S)],
                [c * (L.rOuter + 0.005 * S), L.rimBotY + 0.003 * S, s * (L.rOuter + 0.005 * S)]
            ];
            const ribGeo = makeTaperedTube(ribPts, 0.0075 * S, 8, 6, { profile: 'strap', capEnds: true });
            animGroup.add(makeMesh(`ashtray_bumper_rib_${i + 1}`, ribGeo, matBrass));
            ribGeo.dispose();
        }

        const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
        for (let i = 0; i < 8; i++) {
            const ang = (i * 0.25) * Math.PI;
            const rivet = makeMesh(`ashtray_base_rivet_${i + 1}`, rivetGeo, matBrass);
            rivet.position.set(Math.cos(ang) * L.rBase * 1.06, 0.012 * S, Math.sin(ang) * L.rBase * 1.06);
            animGroup.add(rivet);
        }
        rivetGeo.dispose();

        const plaqueW = Math.min(0.095 * S, L.rOuter * 0.56);
        const plaqueH = 0.036 * S;
        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.003 * S, 1, 2.5));
        const plaqueMesh = makeMesh('ashtray_front_plaque', plaqueGeo, matBrass);
        plaqueMesh.position.set(0, L.rimBotY * 0.54, L.rOuter + 0.003 * S);
        animGroup.add(markNamedPart(plaqueMesh));
        plaqueGeo.dispose();

        mountSurfaceDecal('ashtray_crest_decal', plaqueMesh, matCrestDecal, [plaqueW * 0.86, plaqueH * 0.78], {
            face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });
    }

    if (hasCigarStub) {
        const cigAng = Math.PI * 0.25;
        const c = Math.cos(cigAng), s = Math.sin(cigAng);
        const pButt = [c * (L.rOuter + 0.038 * S), L.rimBotY + L.rCigar + 0.008 * S, s * (L.rOuter + 0.038 * S)];
        const pMid = [c * L.rRimMid, L.rimBotY + L.rCigar + 0.002 * S, s * L.rRimMid];
        const pTip = [c * (L.rInner * 0.24), L.ashTopY + L.rCigar * 0.78, s * (L.rInner * 0.24)];

        const cigarGeo = makeTaperedTube([pButt, pMid, pTip], [L.rCigar * 0.94, L.rCigar, L.rCigar * 0.96], 10, 10, {
            profile: 'round', capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh('cigar_stub_body', cigarGeo, matCigar)));
        cigarGeo.dispose();

        const bandStart = [
            pButt[0] * 0.64 + pMid[0] * 0.36,
            pButt[1] * 0.64 + pMid[1] * 0.36,
            pButt[2] * 0.64 + pMid[2] * 0.36
        ];
        const bandEnd = [
            pButt[0] * 0.28 + pMid[0] * 0.72,
            pButt[1] * 0.28 + pMid[1] * 0.72,
            pButt[2] * 0.28 + pMid[2] * 0.72
        ];
        const bandGeo = makeTaperedTube([bandStart, bandEnd], L.rCigar * 1.07, 4, 10, { profile: 'round', capEnds: true });
        animGroup.add(makeMesh('cigar_paper_band', bandGeo, matCigarBand));
        bandGeo.dispose();

        const ashTipPos = [
            pTip[0] - c * 0.014 * S,
            pTip[1] - 0.003 * S,
            pTip[2] - s * 0.014 * S
        ];
        const cigarAshGeo = makeSmoothBlob(L.rCigar * 0.96, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 4.0, seed: 53 });
        const cigarAsh = makeMesh('cigar_ash_tip', cigarAshGeo, matAsh);
        cigarAsh.position.set(ashTipPos[0], ashTipPos[1], ashTipPos[2]);
        animGroup.add(cigarAsh);
        cigarAshGeo.dispose();

        const emberGeo = makeSmoothBlob(L.rCigar * 0.78, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.5, seed: 61 });
        const emberMesh = makeMesh('cigar_ember_core', emberGeo, matEmber, false);
        emberMesh.position.set(
            pTip[0] - c * 0.005 * S,
            pTip[1] - 0.001 * S,
            pTip[2] - s * 0.005 * S
        );
        animGroup.add(markNamedPart(emberMesh));
        emberGeo.dispose();

        const matchSpecs = [
            { x0: -0.042 * S, z0: -0.025 * S, x1: -0.004 * S, z1: -0.052 * S, tiltY: 0.003 * S },
            { x0: -0.018 * S, z0: 0.036 * S, x1: -0.054 * S, z1: 0.014 * S, tiltY: 0.002 * S }
        ];
        for (let i = 0; i < matchSpecs.length; i++) {
            const ms = matchSpecs[i];
            const y0 = L.ashTopY + 0.002 * S;
            const y1 = L.ashTopY + 0.002 * S + ms.tiltY;
            const stickGeo = makeTaperedTube([[ms.x0, y0, ms.z0], [ms.x1, y1, ms.z1]], 0.0032 * S, 4, 6, {
                profile: 'rect', capEnds: true
            });
            animGroup.add(makeMesh(`matchstick_shaft_${i + 1}`, stickGeo, matMatchWood));
            stickGeo.dispose();

            const headGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
            const headMesh = makeMesh(`matchstick_head_${i + 1}`, headGeo, matCigarBand);
            headMesh.position.set(ms.x1, y1, ms.z1);
            animGroup.add(headMesh);
            headGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [0, L.bowlH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('impact_fx', animGroup, [0, L.bowlH * 0.45, L.rOuter], [0, 0, 0], { accepts: ['vfx_impact', 'vfx_trail'] });
    addSocket('top_stack', animGroup, [0, L.ashTopY + 0.004 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });

    addAutoCollider(animGroup, { name: 'col_ashtray_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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