// Asset: fire_arrow | Pack: projectile_ammo_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 4-Stage Incendiary Broadhead Arrow (Brazier Cage / Barbed Bodkin -> Vented Ferrule & Wick -> Wrapped Fluted Shaft -> Helical Flame Fletching & Recessed Nock)
// Rig: projectile_flight (spin_pivot + optional core_pivot flame crown, nose_hit & tail_trail sockets)

export const meta = {
    id: 'fire_arrow',
    name: 'Fire Arrow',
    pack: 'projectile_ammo_pack',
    archetype: 'projectile_ammo',
    rigClass: 'projectile_flight',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_projectile', 'spin_stabilized', 'incendiary', 'energy_core'],
    sceneTags: ['projectile', 'arrow', 'fire', 'incendiary', 'broadhead', 'ranger', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 50, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ember_forge', options: ['ember_forge', 'phoenix_gold', 'blue_wildfire'] },
        warheadStyle: { type: 'select', group: 'structure', default: 'cage_broadhead', options: ['cage_broadhead', 'barbed_bodkin'] },
        shaftLength: { type: 'number', group: 'proportion', default: 0.88, min: 0.70, max: 1.06, step: 0.06 },
        finCount: { type: 'number', group: 'structure', default: 3, min: 3, max: 4, step: 1 },
        hasFlameCrown: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ember Brazier Arrow', values: { colorway: 'ember_forge', warheadStyle: 'cage_broadhead', shaftLength: 0.88, finCount: 3, hasFlameCrown: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Fire Bolt', values: { colorway: 'ember_forge', warheadStyle: 'barbed_bodkin', shaftLength: 0.70, finCount: 3, hasFlameCrown: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Phoenix Siege Shaft', values: { colorway: 'phoenix_gold', warheadStyle: 'cage_broadhead', shaftLength: 1.06, finCount: 4, hasFlameCrown: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Blue Wildfire Night', values: { colorway: 'blue_wildfire', warheadStyle: 'cage_broadhead', shaftLength: 0.94, finCount: 3, hasFlameCrown: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Quad-Fletch Bodkin', values: { colorway: 'phoenix_gold', warheadStyle: 'barbed_bodkin', shaftLength: 0.82, finCount: 4, hasFlameCrown: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['recurve_war_bow', 'leather_archer_quiver', 'oil_pitch_brazier', 'explosive_fire_bomb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, inferPropVfxRoleProfile,
        makeLatheProfile, makeDiamondBlade, makeBeveledExtrude, makeRecessedPanel,
        makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ember_forge', 'phoenix_gold', 'blue_wildfire'], 'ember_forge');
    const warheadStyle = pick(options.warheadStyle, ['cage_broadhead', 'barbed_bodkin'], 'cage_broadhead');
    const shaftLength = clamp(options.shaftLength, 0.70, 1.06, 0.88);
    const finCount = clampInt(options.finCount, 3, 4, 3);
    const hasFlameCrown = options.hasFlameCrown !== undefined ? Boolean(options.hasFlameCrown) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, warheadStyle, shaftLength, finCount, hasFlameCrown, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        ember_forge: {
            head: '#B8C4D0', collar: '#D4A24C', iron: '#3A414A', shaft: '#6E4726',
            wrap: '#4A2E1E', wick: '#C29B6C', vane: '#C93B4B', ember: '#FF6B1A', flameTip: '#FFBE3B'
        },
        phoenix_gold: {
            head: '#DCE4EC', collar: '#E6B84C', iron: '#4B3E38', shaft: '#82522B',
            wrap: '#6B242B', wick: '#D9B882', vane: '#E86A2C', ember: '#FF9E2C', flameTip: '#FFF2A6'
        },
        blue_wildfire: {
            head: '#C2CDD8', collar: '#8E9EB2', iron: '#2C3440', shaft: '#4A3B32',
            wrap: '#262C36', wick: '#9AA8B8', vane: '#2F6FD6', ember: '#00E5FF', flameTip: '#A6F4FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.ember_forge;

    const L = strictLayout({
        S,
        len: shaftLength * S,
        halfL: shaftLength * 0.5 * S,
        rShaft: 0.015 * S,
        rCollar: 0.027 * S,
        rCage: 0.036 * S,
        rRivet: 0.0045 * S,
        headLen: 0.22 * S,
        collarLen: 0.088 * S,
        vaneLen: 0.195 * S,
        finCount,
        hasFlameCrown
    });

    const matHead = makeMat('mat_fire_arrow_head', 'metal_hardware', {
        color: pal.head, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
    });
    const matCollar = makeMat('mat_fire_arrow_collar', 'metal_hardware', {
        color: pal.collar, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, aoAxis: 'radial_y'
    });
    const matIron = makeMat('mat_fire_arrow_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.82, aoAxis: 'uniform'
    });
    const matShaft = makeMat('mat_fire_arrow_shaft', 'wood_natural', {
        color: pal.shaft, roughness: 0.74, metalness: 0.02, aoAxis: 'radial_y'
    });
    const matWrap = makeMat('mat_fire_arrow_wrap', 'secondary_trim', {
        color: pal.wrap, roughness: 0.78, metalness: 0.04, microKind: 'leather', aoAxis: 'uniform'
    });
    const matWick = makeMat('mat_fire_arrow_wick', 'cloth_accent', {
        color: pal.wick, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matVane = makeMat('mat_fire_arrow_vane', 'cloth_accent', {
        color: pal.vane, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold', aoAxis: 'uniform'
    });
    const matEmber = makeMat('mat_fire_arrow_ember', 'emissive_core', {
        color: pal.ember, roughness: 0.14, metalness: 0.08,
        emissive: pal.ember, emissiveIntensity: nightMode ? 1.65 : 0.55,
        dayEmissive: pal.ember, dayEmissiveIntensity: 0.55,
        nightEmissive: pal.ember, nightEmissiveIntensity: 1.65,
        aoAxis: 'uniform'
    });
    const matFlameTip = makeMat('mat_fire_arrow_flame_tip', 'emissive_core', {
        color: pal.flameTip, roughness: 0.16, metalness: 0.04,
        emissive: pal.flameTip, emissiveIntensity: nightMode ? 1.45 : 0.45,
        dayEmissive: pal.flameTip, dayEmissiveIntensity: 0.45,
        nightEmissive: pal.flameTip, nightEmissiveIntensity: 1.45,
        aoAxis: 'uniform'
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ember_forge;
        if (matByName.mat_fire_arrow_head) matByName.mat_fire_arrow_head.color.set(p.head);
        if (matByName.mat_fire_arrow_collar) matByName.mat_fire_arrow_collar.color.set(p.collar);
        if (matByName.mat_fire_arrow_iron) matByName.mat_fire_arrow_iron.color.set(p.iron);
        if (matByName.mat_fire_arrow_shaft) matByName.mat_fire_arrow_shaft.color.set(p.shaft);
        if (matByName.mat_fire_arrow_wrap) matByName.mat_fire_arrow_wrap.color.set(p.wrap);
        if (matByName.mat_fire_arrow_wick) matByName.mat_fire_arrow_wick.color.set(p.wick);
        if (matByName.mat_fire_arrow_vane) matByName.mat_fire_arrow_vane.color.set(p.vane);
        if (matByName.mat_fire_arrow_ember) {
            matByName.mat_fire_arrow_ember.color.set(p.ember);
            setDayEmissive(matByName.mat_fire_arrow_ember, p.ember, 0.55);
            setNightEmissive(matByName.mat_fire_arrow_ember, p.ember, 1.65);
        }
        if (matByName.mat_fire_arrow_flame_tip) {
            matByName.mat_fire_arrow_flame_tip.color.set(p.flameTip);
            setDayEmissive(matByName.mat_fire_arrow_flame_tip, p.flameTip, 0.45);
            setNightEmissive(matByName.mat_fire_arrow_flame_tip, p.flameTip, 1.45);
        }
    });

    const spinPivot = markNamedPart(mountPivotAtLocal('spin_pivot', animGroup, [0, 0, 0], {
        role: 'projectile_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: roleProfile.idleMotion
    }));

    const shaftStartZ = -L.halfL + 0.04 * S;
    const shaftEndZ = L.halfL - L.headLen;

    // Stage 3 base: Main tapered hardwood shaft (watertight lathe, radial_y AO)
    const shaftGeo = makeLatheProfile([
        [0, shaftStartZ],
        [L.rShaft * 0.90, shaftStartZ],
        [L.rShaft, shaftStartZ + 0.08 * S],
        [L.rShaft * 1.04, 0],
        [L.rShaft * 1.12, shaftEndZ + 0.02 * S],
        [0, shaftEndZ + 0.02 * S]
    ], 14);
    shaftGeo.rotateX(Math.PI * 0.5);
    spinPivot.add(markNamedPart(makeMesh('fire_arrow_main_shaft', shaftGeo, matShaft)));
    shaftGeo.dispose();

    // Stage 2: Sculpted stepped brass ferrule collar + thermal vents + oil-soaked wick + rivets
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.18, 0],
        [L.rCollar * 0.94, 0.014 * S],
        [L.rCollar, L.collarLen * 0.52],
        [L.rCollar * 0.86, L.collarLen * 0.86],
        [L.rShaft * 1.32, L.collarLen],
        [0, L.collarLen]
    ], 12));
    collarGeo.rotateX(Math.PI * 0.5);
    const collar = markNamedPart(makeMesh('fire_arrow_ferrule_collar', collarGeo, matCollar));
    collar.position.set(0, 0, shaftEndZ - L.collarLen * 0.56);
    spinPivot.add(collar);
    collarGeo.dispose();

    const ventGeo = makeRecessedPanel(0.020 * S, 0.050 * S, 0.014 * S, 0.004 * S, 0.007 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const vent = makeMesh(`fire_arrow_collar_vent_${i + 1}`, ventGeo, matIron);
        vent.position.set(Math.cos(a) * L.rCollar * 0.92, Math.sin(a) * L.rCollar * 0.92, shaftEndZ - 0.012 * S);
        vent.rotation.set(Math.PI * 0.5, 0, a - Math.PI * 0.5);
        spinPivot.add(vent);
    }
    ventGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rivet = makeMesh(`fire_arrow_collar_rivet_${i + 1}`, rivetGeo, matCollar);
        rivet.position.set(Math.cos(a) * L.rCollar * 0.96, Math.sin(a) * L.rCollar * 0.96, shaftEndZ - 0.022 * S);
        spinPivot.add(rivet);
    }
    rivetGeo.dispose();

    const wickPts = [];
    for (let k = 0; k <= 20; k++) {
        const t = k / 20;
        const ang = t * Math.PI * 5;
        const r = L.rShaft * 1.18 + Math.sin(t * Math.PI) * 0.005 * S;
        wickPts.push([Math.cos(ang) * r, Math.sin(ang) * r, shaftEndZ - L.collarLen * 0.56 - 0.068 * S + t * 0.072 * S]);
    }
    const wickGeo = makeTaperedTube(wickPts, 0.007 * S, 20, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('fire_arrow_wick_wrap', wickGeo, matWick)));
    wickGeo.dispose();

    // Stage 1: Incendiary Warhead (Broadhead + Barbs + Brazier Cage OR Bodkin Cross-Fins)
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(L.headLen, 0.066 * S, 0.088 * S, 0.024 * S, 0.44), 0.16);
    bladeGeo.rotateX(Math.PI * 0.5);
    const mainBlade = markNamedPart(makeMesh('fire_arrow_warhead_blade', bladeGeo, matHead));
    mainBlade.position.set(0, 0, shaftEndZ + 0.012 * S);
    spinPivot.add(mainBlade);
    bladeGeo.dispose();

    const barbGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, -0.020 * S],
        [0.064 * S, -0.040 * S],
        [0.048 * S, 0.028 * S],
        [0, 0.086 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S }));
    for (const sgn of [-1, 1]) {
        const barb = makeMesh(`fire_arrow_warhead_barb_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matHead);
        barb.rotation.set(Math.PI * 0.5, 0, sgn > 0 ? 0 : Math.PI);
        barb.position.set(0, 0, shaftEndZ + 0.068 * S);
        spinPivot.add(barb);
    }
    barbGeo.dispose();

    if (warheadStyle === 'cage_broadhead') {
        const emberGeo = makeFaceted(makeSmoothBlob(0.023 * S, { wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.2, scaleZ: 1.45, seed: 7 }));
        const emberCore = markNamedPart(makeMesh('fire_arrow_ember_core', emberGeo, matEmber, false));
        emberCore.position.set(0, 0, shaftEndZ + 0.036 * S);
        spinPivot.add(emberCore);
        emberGeo.dispose();

        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
            const c = Math.cos(a);
            const s = Math.sin(a);
            const ribPts = [
                [c * L.rCollar * 0.78, s * L.rCollar * 0.78, shaftEndZ - 0.006 * S],
                [c * L.rCage, s * L.rCage, shaftEndZ + 0.024 * S],
                [c * L.rCage * 0.96, s * L.rCage * 0.96, shaftEndZ + 0.054 * S],
                [c * L.rShaft * 1.15, s * L.rShaft * 1.15, shaftEndZ + 0.084 * S]
            ];
            const cageRibGeo = makeTaperedTube(ribPts, [0.0055 * S, 0.006 * S, 0.0055 * S, 0.0045 * S], 12, 6, { profile: 'd_trim' });
            spinPivot.add(makeMesh(`fire_arrow_cage_rib_${i + 1}`, cageRibGeo, matIron));
            cageRibGeo.dispose();
        }

        const cageRingGeo = new THREE.TorusGeometry(L.rShaft * 1.28, 0.0045 * S, 8, 16);
        const cageRing = markNamedPart(makeMesh('fire_arrow_cage_ring', cageRingGeo, matCollar));
        cageRing.position.set(0, 0, shaftEndZ + 0.082 * S);
        spinPivot.add(cageRing);
        cageRingGeo.dispose();
    } else {
        const bodkinFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, -0.010 * S],
            [0.044 * S, -0.024 * S],
            [0.032 * S, 0.044 * S],
            [0, 0.095 * S]
        ], 0.011 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S }));
        for (const [tag, rotZ] of [['top', Math.PI * 0.5], ['bot', -Math.PI * 0.5]]) {
            const bFin = makeMesh(`fire_arrow_bodkin_fin_${tag}`, bodkinFinGeo, matIron);
            bFin.rotation.set(Math.PI * 0.5, 0, rotZ);
            bFin.position.set(0, 0, shaftEndZ + 0.056 * S);
            spinPivot.add(bFin);
        }
        bodkinFinGeo.dispose();

        const bodkinCoreGeo = makeLatheProfile([
            [0, 0],
            [L.rShaft * 1.42, 0.006 * S],
            [L.rShaft * 1.52, 0.026 * S],
            [L.rShaft * 1.32, 0.046 * S],
            [0, 0.052 * S]
        ], 12);
        bodkinCoreGeo.rotateX(Math.PI * 0.5);
        const bodkinCore = markNamedPart(makeMesh('fire_arrow_ember_core', bodkinCoreGeo, matEmber, false));
        bodkinCore.position.set(0, 0, shaftEndZ + 0.014 * S);
        spinPivot.add(bodkinCore);
        bodkinCoreGeo.dispose();
    }

    // Stage 3 details: Spiral leather grip wrap, reinforcing bands, fluting ribs, flame stencil decal
    const wrapPts = [];
    for (let k = 0; k <= 24; k++) {
        const t = k / 24;
        const ang = t * Math.PI * 6;
        const r = L.rShaft + 0.0032 * S;
        wrapPts.push([Math.cos(ang) * r, Math.sin(ang) * r, -0.11 * S + t * 0.22 * S]);
    }
    const wrapGeo = makeTaperedTube(wrapPts, 0.006 * S, 24, 6, { profile: 'strap' });
    spinPivot.add(markNamedPart(makeMesh('fire_arrow_shaft_wrap', wrapGeo, matWrap)));
    wrapGeo.dispose();

    const bandGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.05, 0],
        [L.rShaft * 1.34, 0.004 * S],
        [L.rShaft * 1.34, 0.020 * S],
        [L.rShaft * 1.05, 0.024 * S],
        [0, 0.024 * S]
    ], 12);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bi, bz] of [[1, -0.125 * S], [2, 0.115 * S], [3, shaftStartZ + L.vaneLen + 0.022 * S]]) {
        const band = makeMesh(`fire_arrow_shaft_band_${bi}`, bandGeo, matCollar);
        band.position.set(0, 0, bz);
        spinPivot.add(band);
    }
    bandGeo.dispose();

    const ribGeo = makeRoundedBox(0.005 * S, 0.005 * S, 0.24 * S, 0.002 * S, 1, 2.5);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
        const rib = makeMesh(`fire_arrow_shaft_rib_${i + 1}`, ribGeo, matIron);
        rib.position.set(Math.cos(a) * (L.rShaft + 0.0012 * S), Math.sin(a) * (L.rShaft + 0.0012 * S), -0.01 * S);
        spinPivot.add(rib);
    }
    ribGeo.dispose();

    const matStencil = makeCanvasDecal('mat_fire_arrow_stencil', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#3A414A';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.fillStyle = '#FF6B1A';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.12, h * 0.78);
        ctx2d.lineTo(w * 0.50, h * 0.14);
        ctx2d.lineTo(w * 0.88, h * 0.78);
        ctx2d.lineTo(w * 0.50, h * 0.56);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFE082';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, h * 0.72);
        ctx2d.lineTo(w * 0.50, h * 0.34);
        ctx2d.lineTo(w * 0.70, h * 0.72);
        ctx2d.closePath();
        ctx2d.fill();
    }, { width: 128, height: 64, roughness: 0.30, metalness: 0.22 });
    mountSurfaceDecal('fire_arrow_flame_stencil', collar, matStencil, [0.024 * S, 0.026 * S], {
        face: '+y', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: spinPivot
    });

    // Stage 4: Helical Flame-Notched Fletching Vanes (4.5 deg cant) + Binding + Recessed Nock
    const vaneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [0, 0],
        [L.vaneLen * 0.86, 0],
        [L.vaneLen, 0.048 * S],
        [L.vaneLen * 0.62, 0.060 * S],
        [L.vaneLen * 0.48, 0.036 * S],
        [L.vaneLen * 0.32, 0.054 * S],
        [L.vaneLen * 0.18, 0.032 * S],
        [0.018 * S, 0.022 * S]
    ], 0.006 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S }));
    for (let i = 0; i < L.finCount; i++) {
        const ang = (i / L.finCount) * Math.PI * 2;
        const vane = markNamedPart(makeMesh(`fire_arrow_fletching_vane_${i + 1}`, vaneGeo, matVane));
        vane.rotation.order = 'ZYX';
        vane.rotation.set(0.078, 0, ang);
        vane.position.set(Math.cos(ang) * L.rShaft * 0.84, Math.sin(ang) * L.rShaft * 0.84, shaftStartZ + 0.022 * S);
        spinPivot.add(vane);
    }
    vaneGeo.dispose();

    const bindingGeo = makeLatheProfile([
        [0, 0],
        [L.rShaft * 1.05, 0],
        [L.rShaft * 1.28, 0.005 * S],
        [L.rShaft * 1.28, 0.018 * S],
        [L.rShaft * 1.05, 0.022 * S],
        [0, 0.022 * S]
    ], 12);
    bindingGeo.rotateX(Math.PI * 0.5);
    const binding = markNamedPart(makeMesh('fire_arrow_vane_binding', bindingGeo, matWrap));
    binding.position.set(0, 0, shaftStartZ + 0.006 * S);
    spinPivot.add(binding);
    bindingGeo.dispose();

    const nockGeo = makeRecessedPanel(L.rShaft * 2.15, L.rShaft * 2.15, 0.044 * S, 0.005 * S, 0.024 * S, 0.003 * S);
    const nock = markNamedPart(makeMesh('fire_arrow_rear_nock', nockGeo, matCollar));
    nock.rotation.y = Math.PI;
    nock.position.set(0, 0, shaftStartZ - 0.016 * S);
    spinPivot.add(nock);
    nockGeo.dispose();

    // Optional Energy Core: Stylized Sculpted Flame Crown & Floating Ember Sparks
    if (L.hasFlameCrown) {
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0, shaftEndZ + 0.032 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['z'],
            idleMotion: { spinRpm: -42, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
        }));

        const petalGeo = makeBeveledExtrude([
            [0.024 * S, L.rCage * 0.72],
            [0.008 * S, L.rCage * 1.18],
            [-0.042 * S, L.rCage * 1.56],
            [-0.095 * S, L.rCage * 1.38],
            [-0.056 * S, L.rCage * 1.14],
            [-0.024 * S, L.rCage * 0.86]
        ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.004 * S });
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2;
            const petal = markNamedPart(makeMesh(`fire_arrow_flame_petal_${i + 1}`, petalGeo, i % 2 === 0 ? matEmber : matFlameTip, false));
            petal.rotation.z = ang;
            corePivot.add(petal);
        }
        petalGeo.dispose();

        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 3; i++) {
            const ang = (i / 3) * Math.PI * 2 + Math.PI / 3;
            const spark = makeMesh(`fire_arrow_ember_spark_${i + 1}`, sparkGeo, matFlameTip, false);
            spark.position.set(Math.cos(ang) * L.rCage * 1.62, Math.sin(ang) * L.rCage * 1.62, -0.048 * S - i * 0.016 * S);
            spark.userData.allowFloat = true;
            corePivot.add(spark);
        }
        sparkGeo.dispose();
    }

    addSocket('nose_hit', animGroup, [0, 0, shaftEndZ + L.headLen + 0.012 * S], [0, 0, 0], { accepts: ['vfx_impact'] });
    addSocket('tail_trail', animGroup, [0, 0, shaftStartZ - 0.038 * S], [0, Math.PI, 0], { accepts: ['vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_fire_arrow_main', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'projectile' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {}
    });
}