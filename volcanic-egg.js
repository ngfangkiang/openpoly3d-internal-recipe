// Asset: volcanic_egg | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted basalt-obsidian dragon egg with glowing magma fissures, core crystal, and optional brass claw cradle & orbiting rune ring.
export const meta = {
    id: 'volcanic_egg',
    name: 'Volcanic Egg',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'hatchable_relic'],
    sceneTags: ['volcanic', 'egg', 'dragon', 'magma', 'lava', 'loot', 'pickup', 'relic', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        magmaVariant: { type: 'select', group: 'style', default: 'molten_amber', options: ['molten_amber', 'obsidian_crimson', 'azure_plasma'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        eggPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        hasCradleAndRing: { type: 'boolean', group: 'structure', default: true },
        scalePlating: { type: 'select', group: 'structure', default: 'armored', options: ['smooth', 'armored', 'crowned'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Molten Dragon Egg', values: { magmaVariant: 'molten_amber', accentColor: '', eggPlumpness: 1.0, hasCradleAndRing: true, scalePlating: 'armored', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Smooth Ember Egg', values: { magmaVariant: 'molten_amber', accentColor: '', eggPlumpness: 0.88, hasCradleAndRing: false, scalePlating: 'smooth', nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Crowned Caldera Egg', values: { magmaVariant: 'obsidian_crimson', accentColor: '', eggPlumpness: 1.14, hasCradleAndRing: true, scalePlating: 'crowned', nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Awakening Magma Core', values: { magmaVariant: 'obsidian_crimson', accentColor: '#FF6B1A', eggPlumpness: 1.02, hasCradleAndRing: true, scalePlating: 'armored', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Azure Plasma Clutch', values: { magmaVariant: 'azure_plasma', accentColor: '#00E5FF', eggPlumpness: 0.94, hasCradleAndRing: false, scalePlating: 'crowned', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['magma_incubator_pedestal', 'ember_drake_hatchling', 'obsidian_hatching_tongs', 'volcanic_rune_seal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, makeBeveledExtrude,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        mountPivotAtLocal, makeOffsetGroup,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const magmaVariant = pick(options.magmaVariant, ['molten_amber', 'obsidian_crimson', 'azure_plasma'], 'molten_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const eggPlumpness = clamp(options.eggPlumpness, 0.85, 1.18, 1.0);
    const hasCradleAndRing = options.hasCradleAndRing !== undefined ? Boolean(options.hasCradleAndRing) : true;
    const scalePlating = pick(options.scalePlating, ['smooth', 'armored', 'crowned'], 'armored');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ magmaVariant, accentColor, eggPlumpness, hasCradleAndRing, scalePlating, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity: scalePlating === 'crowned' ? 'legendary' : 'epic'
    });

    const PALETTES = {
        molten_amber: { shell: '#3C3538', scale: '#282328', basalt: '#4D474B', brass: '#D4A24C', core: '#FF8C1A', obsidian: '#221C26' },
        obsidian_crimson: { shell: '#2B252E', scale: '#1D1822', basalt: '#3F3A42', brass: '#C98A42', core: '#FF3B4E', obsidian: '#18141E' },
        azure_plasma: { shell: '#2C3442', scale: '#1E2533', basalt: '#434C5C', brass: '#B8C4D0', core: '#00E5FF', obsidian: '#16202E' }
    };
    const pal = PALETTES[magmaVariant] || PALETTES.molten_amber;
    const coreHex = resolveHex(accentColor, pal.core);

    const baseH = (hasCradleAndRing ? 0.052 : 0.036) * S;
    const eggBotY = baseH * 0.42;
    const eggH = 0.365 * S;
    const rEggMax = 0.132 * S * eggPlumpness;
    const L = strictLayout({
        S,
        eggPlumpness,
        baseH,
        eggBotY,
        eggH,
        eggTopY: eggBotY + eggH,
        rEggMax,
        rBase: rEggMax * (hasCradleAndRing ? 1.12 : 1.02),
        rRingInner: rEggMax * 1.12 + 0.034 * S,
        rRingOuter: rEggMax * 1.12 + 0.052 * S,
        rMedallion: 0.035 * S
    });

    const matShell = makeMat('mat_egg_shell', 'primary_surface', {
        color: pal.shell, roughness: 0.84, metalness: 0.04, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matScale = makeMat('mat_egg_scale', 'secondary_trim', {
        color: pal.scale, roughness: 0.46, metalness: 0.14, microKind: 'scales'
    });
    const matBasalt = makeMat('mat_basalt_plinth', 'stone_mineral', {
        color: pal.basalt, roughness: 0.90, metalness: 0.02, microKind: 'stone'
    });
    const matObsidian = makeMat('mat_obsidian_crest', 'secondary_trim', {
        color: pal.obsidian, roughness: 0.12, metalness: 0.32, clearcoat: 0.80, clearcoatRoughness: 0.12
    });
    const matBrass = makeMat('mat_cradle_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matOrbitRing = makeMat('mat_orbit_ring', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matMagma = makeMat('mat_magma_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.05,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.55,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.55,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_volcanic_rune_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#241E26';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.58);
        ctx.quadraticCurveTo(cx + r * 0.38, cy - r * 0.04, cx + r * 0.22, cy + r * 0.42);
        ctx.quadraticCurveTo(cx, cy + r * 0.22, cx, cy + r * 0.54);
        ctx.quadraticCurveTo(cx, cy + r * 0.22, cx - r * 0.22, cy + r * 0.42);
        ctx.quadraticCurveTo(cx - r * 0.38, cy - r * 0.04, cx, cy - r * 0.58);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF3C4';
        ctx.beginPath();
        ctx.arc(cx, cy + r * 0.05, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.32, metalness: 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.magmaVariant] || PALETTES.molten_amber;
        const g = rHex(applied.accentColor, p.core);
        if (matByName.mat_egg_shell) matByName.mat_egg_shell.color.set(p.shell);
        if (matByName.mat_egg_scale) matByName.mat_egg_scale.color.set(p.scale);
        if (matByName.mat_basalt_plinth) matByName.mat_basalt_plinth.color.set(p.basalt);
        if (matByName.mat_obsidian_crest) matByName.mat_obsidian_crest.color.set(p.obsidian);
        if (matByName.mat_cradle_brass) matByName.mat_cradle_brass.color.set(p.brass);
        if (matByName.mat_orbit_ring) matByName.mat_orbit_ring.color.set(p.brass);
        if (matByName.mat_magma_core) {
            matByName.mat_magma_core.color.set(g);
            setDayEmissive(matByName.mat_magma_core, g, 0.55);
            setNightEmissive(matByName.mat_magma_core, g, 1.55);
        }
        if (matByName.mat_volcanic_rune_decal) {
            setDayEmissive(matByName.mat_volcanic_rune_decal, g, 0.18);
            setNightEmissive(matByName.mat_volcanic_rune_decal, g, 0.75);
        }
    });

    const evalEggR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.eggBotY) / L.eggH));
        if (u <= 0 || u >= 1) return 0;
        return L.rEggMax * Math.sin(u * Math.PI) * (1.12 - 0.38 * u) / 0.96;
    };

    const evalEggSlope = (y) => {
        const dy = 0.004 * S;
        const r0 = evalEggR(Math.max(L.eggBotY + 0.002 * S, y - dy));
        const r1 = evalEggR(Math.min(L.eggTopY - 0.002 * S, y + dy));
        return Math.atan2(r1 - r0, dy * 2);
    };

    const shellPts = [];
    for (let i = 0; i <= 16; i++) {
        const u = i / 16;
        const y = L.eggBotY + u * L.eggH;
        shellPts.push([i === 0 || i === 16 ? 0 : evalEggR(y), y]);
    }
    const eggShellGeo = makeLatheProfile(shellPts, 20);
    animGroup.add(markNamedPart(makeMesh('volcanic_egg_shell', eggShellGeo, matShell)));
    eggShellGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rBase * 0.92, 0], [L.rBase, 0.014 * S], [L.rBase * 0.96, L.baseH * 0.78],
        [L.rBase * 0.78, L.baseH + 0.022 * S], [L.rBase * 0.56, L.baseH * 0.70], [0, L.baseH * 0.58]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('egg_basalt_plinth', plinthGeo, matBasalt)));
    plinthGeo.dispose();

    for (let i = 0; i < 5; i++) {
        const ang = (i / 5) * Math.PI * 2 + 0.28 + (rand() - 0.5) * 0.14;
        const rDist = L.rBase * (0.76 + rand() * 0.14);
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, {
            wSeg: 7, hSeg: 5, amp: 0.22, freq: 2.4,
            scaleX: 1.15 + rand() * 0.25, scaleY: 0.68 + rand() * 0.22, scaleZ: 0.95 + rand() * 0.2, seed: 101 + i * 17
        })));
        const rock = makeMesh(`egg_basalt_rock_${i + 1}`, rockGeo, matBasalt);
        rock.position.set(Math.cos(ang) * rDist, 0.022 * S, Math.sin(ang) * rDist);
        rock.rotation.set((rand() - 0.5) * 0.18, ang + rand() * 0.5, (rand() - 0.5) * 0.18);
        animGroup.add(rock);
        rockGeo.dispose();
    }

    const noduleGeo = makeFaceted(makeSmoothBlob(0.015 * S, { wSeg: 6, hSeg: 5, amp: 0.16, freq: 2.0, seed: 303 }));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.12) * Math.PI;
        const rNod = L.rBase * 0.68;
        const nod = makeMesh(`egg_ember_nodule_${i + 1}`, noduleGeo, matMagma, false);
        nod.position.set(Math.cos(ang) * rNod, L.baseH * 0.78, Math.sin(ang) * rNod);
        nod.scale.set(1.1, 0.72, 1.1);
        animGroup.add(nod);
    }
    noduleGeo.dispose();

    const veinSpecs = [
        { a0: 0.18, u0: 0.16, u1: 0.88, twist: 0.42, wig: 0.14, rad: 0.0085 },
        { a0: 1.24, u0: 0.18, u1: 0.82, twist: -0.36, wig: 0.12, rad: 0.0075 },
        { a0: 2.30, u0: 0.15, u1: 0.90, twist: 0.34, wig: 0.15, rad: 0.0082 },
        { a0: 3.38, u0: 0.20, u1: 0.84, twist: -0.44, wig: 0.13, rad: 0.0078 },
        { a0: 4.42, u0: 0.16, u1: 0.86, twist: 0.30, wig: 0.11, rad: 0.0072 },
        { a0: 5.36, u0: 0.22, u1: 0.78, twist: -0.28, wig: 0.14, rad: 0.0070 }
    ];
    for (let v = 0; v < veinSpecs.length; v++) {
        const sp = veinSpecs[v];
        const pts = [];
        const rads = [];
        for (let k = 0; k <= 7; k++) {
            const t = k / 7;
            const u = sp.u0 + (sp.u1 - sp.u0) * t;
            const y = L.eggBotY + u * L.eggH;
            const ang = sp.a0 + sp.twist * t + Math.sin(t * Math.PI * 3 + v * 1.4) * sp.wig;
            const r = evalEggR(y) + 0.0018 * S;
            pts.push([Math.cos(ang) * r, y, Math.sin(ang) * r]);
            const taper = Math.sin(t * Math.PI) * 0.72 + 0.28;
            rads.push(sp.rad * S * taper);
        }
        const veinGeo = makeTaperedTube(pts, rads, 10, 6, { profile: 'd_trim' });
        animGroup.add(markNamedPart(makeMesh(`egg_magma_vein_${v + 1}`, veinGeo, matMagma, false)));
        veinGeo.dispose();
    }

    const bezelY = L.eggTopY - 0.022 * S;
    const rBezel = Math.max(0.036 * S, evalEggR(bezelY) + 0.006 * S);
    const apexBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [rBezel * 0.58, bezelY - 0.006 * S], [rBezel * 1.12, bezelY],
        [rBezel * 1.02, bezelY + 0.024 * S], [rBezel * 0.62, bezelY + 0.020 * S],
        [rBezel * 0.58, bezelY - 0.006 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('egg_apex_bezel', apexBezelGeo, matObsidian)));
    apexBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.eggTopY + 0.008 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 1.1 }
    });
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
    coreGeo.scale(0.88, 1.38, 0.88);
    corePivot.add(markNamedPart(makeMesh('egg_magma_core_gem', coreGeo, matMagma, false)));
    coreGeo.dispose();

    if (scalePlating !== 'smooth') {
        const scaleShape = [
            [0, -0.026 * S], [0.022 * S, -0.010 * S], [0.026 * S, 0.012 * S],
            [0.012 * S, 0.028 * S], [-0.012 * S, 0.028 * S], [-0.026 * S, 0.012 * S], [-0.022 * S, -0.010 * S]
        ];
        const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scaleShape, 0.010 * S, 0.0035 * S, {
            axis: 'z', bevelSegments: 2, smoothBevel: true
        }));
        const tiers = [
            { u: 0.25, count: 6, phase: 0.30, sXY: 1.15 },
            { u: 0.46, count: 6, phase: 0.82, sXY: 1.08 },
            { u: 0.68, count: 5, phase: 0.18, sXY: 0.90 }
        ];
        for (let ti = 0; ti < tiers.length; ti++) {
            const tier = tiers[ti];
            const y = L.eggBotY + tier.u * L.eggH;
            const rSurf = evalEggR(y);
            const slope = evalEggSlope(y);
            for (let i = 0; i < tier.count; i++) {
                const ang = tier.phase + (i / tier.count) * Math.PI * 2;
                const sc = makeMesh(`egg_scale_t${ti + 1}_${i + 1}`, scaleGeo, matScale);
                const rPlace = rSurf + 0.003 * S;
                sc.position.set(Math.sin(ang) * rPlace, y, Math.cos(ang) * rPlace);
                sc.rotation.order = 'YXZ';
                sc.rotation.set(slope + 0.08 + (rand() - 0.5) * 0.04, ang, (rand() - 0.5) * 0.06);
                sc.scale.set(tier.sXY, tier.sXY, 1.0);
                animGroup.add(sc);
            }
        }
        scaleGeo.dispose();
    }

    if (scalePlating === 'crowned') {
        const spikeProfile = [
            [0, 0], [0.018 * S, 0], [0.015 * S, 0.026 * S], [0.006 * S, 0.062 * S], [0, 0.072 * S]
        ];
        const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(spikeProfile, 6)));
        const crownSpecs = [
            { u: 0.84, ang: 0.32, pitch: 0.42, sc: 1.12 },
            { u: 0.78, ang: 1.56, pitch: 0.54, sc: 0.96 },
            { u: 0.80, ang: 2.86, pitch: 0.48, sc: 1.08 },
            { u: 0.76, ang: 4.18, pitch: 0.56, sc: 0.92 },
            { u: 0.82, ang: 5.38, pitch: 0.46, sc: 1.02 }
        ];
        for (let i = 0; i < crownSpecs.length; i++) {
            const cs = crownSpecs[i];
            const y = L.eggBotY + cs.u * L.eggH;
            const r = evalEggR(y) - 0.008 * S;
            const spike = makeMesh(`egg_crest_spike_${i + 1}`, spikeGeo, matObsidian);
            spike.position.set(Math.sin(cs.ang) * r, y, Math.cos(cs.ang) * r);
            spike.rotation.order = 'YXZ';
            spike.rotation.set(cs.pitch, cs.ang, 0);
            spike.scale.setScalar(cs.sc);
            animGroup.add(spike);
        }
        spikeGeo.dispose();

        const finShape = [[0, 0], [0.028 * S, 0.018 * S], [0.020 * S, 0.076 * S], [0, 0.095 * S], [-0.010 * S, 0.045 * S]];
        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finShape, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        for (const [idx, sgn] of [1, -1].entries()) {
            const yFin = L.eggBotY + L.eggH * 0.42;
            const rFin = evalEggR(yFin) - 0.006 * S;
            const fin = makeMesh(`egg_side_crest_${idx === 0 ? 'l' : 'r'}`, finGeo, matObsidian);
            fin.position.set(sgn * rFin, yFin, -0.018 * S);
            fin.rotation.set(0.14, sgn * (Math.PI * 0.5 - 0.25), -sgn * 0.28);
            animGroup.add(fin);
        }
        finGeo.dispose();
    }

    if (hasCradleAndRing) {
        const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rBase * 0.82, L.baseH * 0.62], [L.rBase * 0.98, L.baseH * 0.66],
            [L.rBase * 0.96, L.baseH + 0.016 * S], [L.rBase * 0.78, L.baseH + 0.018 * S],
            [L.rBase * 0.82, L.baseH * 0.62]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('egg_cradle_ring', collarGeo, matBrass)));
        collarGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const sA = Math.sin(ang), cA = Math.cos(ang);
            const clawPts = [];
            const clawRads = [];
            for (let k = 0; k <= 7; k++) {
                const t = k / 7;
                const y = L.baseH * 0.72 + t * (L.eggH * 0.58);
                const rClear = Math.max(evalEggR(y), L.rBase * 0.78 * (1 - t)) + 0.012 * S;
                clawPts.push([sA * rClear, y, cA * rClear]);
                clawRads.push((0.0125 - t * 0.0075) * S);
            }
            const clawGeo = makeTaperedTube(clawPts, clawRads, 10, 6, { profile: 'strap' });
            animGroup.add(markNamedPart(makeMesh(`egg_cradle_claw_${i + 1}`, clawGeo, matBrass)));
            clawGeo.dispose();
        }

        const studGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
        for (let i = 0; i < 4; i++) {
            const ang = i * Math.PI * 0.5;
            const stud = makeMesh(`egg_cradle_stud_${i + 1}`, studGeo, matBrass);
            stud.position.set(Math.sin(ang) * L.rBase * 0.96, L.baseH * 0.92, Math.cos(ang) * L.rBase * 0.96);
            animGroup.add(stud);
        }
        studGeo.dispose();

        const yMed = L.eggBotY + L.eggH * 0.30;
        const zMed = evalEggR(yMed) + 0.013 * S;
        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.008 * S], [L.rMedallion * 0.88, -0.008 * S], [L.rMedallion, -0.002 * S],
            [L.rMedallion, 0.007 * S], [L.rMedallion * 0.90, 0.010 * S], [0, 0.010 * S]
        ], 16));
        medGeo.rotateX(Math.PI * 0.5);
        const medallionMesh = markNamedPart(makeMesh('egg_front_medallion', medGeo, matBrass));
        medallionMesh.position.set(0, yMed, zMed);
        animGroup.add(medallionMesh);
        medGeo.dispose();

        mountSurfaceDecal('egg_rune_decal', medallionMesh, matRuneDecal, [L.rMedallion * 1.66, L.rMedallion * 1.66], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        const backClaspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [-0.026 * S, -0.022 * S], [0.026 * S, -0.022 * S], [0.032 * S, 0.014 * S], [0, 0.030 * S], [-0.032 * S, 0.014 * S]
        ], 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }));
        const backClasp = makeMesh('egg_back_clasp', backClaspGeo, matBrass);
        backClasp.position.set(0, yMed, -(evalEggR(yMed) + 0.011 * S));
        backClasp.rotation.y = Math.PI;
        animGroup.add(backClasp);
        backClaspGeo.dispose();

        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.eggBotY + L.eggH * 0.52, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', axes: ['y'],
            idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });
        const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rRingInner, -0.007 * S], [L.rRingOuter, -0.005 * S],
            [L.rRingOuter, 0.005 * S], [L.rRingInner, 0.007 * S],
            [L.rRingInner, -0.007 * S]
        ], 24));
        const ringMesh = markNamedPart(makeMesh('egg_orbit_ring', ringGeo, matOrbitRing, false));
        ringMesh.userData.allowFloat = true;
        ringOffset.add(ringMesh);
        ringGeo.dispose();

        const shardGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
        const rShard = (L.rRingInner + L.rRingOuter) * 0.5;
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const shard = makeMesh(`egg_orbit_ember_${i + 1}`, shardGeo, matMagma, false);
            shard.position.set(Math.cos(ang) * rShard, 0, Math.sin(ang) * rShard);
            shard.scale.set(0.85, 1.35, 0.85);
            shard.userData.allowFloat = true;
            ringOffset.add(shard);
        }
        shardGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.eggBotY + L.eggH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_volcanic_egg_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}