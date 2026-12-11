// Asset: championship_boxing_gloves | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Pair of sculpted pro boxing gloves (lofted knuckle dome, curled hood, tucked thumb + thumb-lock, recessed palm vents, Velcro or lace-up wrist closure) on optional display plinth.
export const meta = {
    id: 'championship_boxing_gloves',
    name: 'Championship Boxing Gloves',
    pack: 'ecommerce_product',
    archetype: 'web3d_showcase',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.62, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['web3d_showcase', 'sports_equipment'],
    sceneTags: ['ecommerce', 'product', 'boxing', 'gloves', 'sports', 'fitness', 'showcase', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_pro', options: ['crimson_pro', 'royal_blue', 'midnight_gold'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        glovePadding: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.18, step: 0.05 },
        closureStyle: { type: 'select', group: 'structure', default: 'velcro_strap', options: ['velcro_strap', 'lace_up'] },
        hasPedestal: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Pro Velcro', values: { colorway: 'crimson_pro', accentColor: '', glovePadding: 1.0, closureStyle: 'velcro_strap', hasPedestal: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact 10oz Pair', values: { colorway: 'royal_blue', accentColor: '', glovePadding: 0.85, closureStyle: 'velcro_strap', hasPedestal: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand 16oz Lace-Up', values: { colorway: 'midnight_gold', accentColor: '', glovePadding: 1.18, closureStyle: 'lace_up', hasPedestal: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Night Ring Showcase', values: { colorway: 'crimson_pro', accentColor: '#FF9E2C', glovePadding: 1.0, closureStyle: 'lace_up', hasPedestal: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Blue Sparring Floor Pair', values: { colorway: 'royal_blue', accentColor: '#00E5FF', glovePadding: 1.1, closureStyle: 'lace_up', hasPedestal: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['heavy_leather_punching_bag', 'boxing_ring_bell_stand', 'pro_speed_jump_rope', 'championship_title_belt'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, lodSeg, strictLayout,
        inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh, makeStrutBetween,
        mountPivotAtLocal, mountOnBounds, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_pro', 'royal_blue', 'midnight_gold'], 'crimson_pro');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const glovePadding = clamp(options.glovePadding, 0.85, 1.18, 1.0);
    const closureStyle = pick(options.closureStyle, ['velcro_strap', 'lace_up'], 'velcro_strap');
    const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, glovePadding, closureStyle, hasPedestal, nightMode, scale: S });

    const PALETTES = {
        crimson_pro: { leather: '#B82632', palm: '#F2E8DC', piping: '#242830', metal: '#D4A24C', plinth: '#232832', lace: '#F6F0E6', glow: '#FF9E2C' },
        royal_blue: { leather: '#2458B8', palm: '#EEF3F8', piping: '#1E242E', metal: '#B8C4D0', plinth: '#222832', lace: '#F2F6FA', glow: '#00E5FF' },
        midnight_gold: { leather: '#242832', palm: '#D8B268', piping: '#14171D', metal: '#D4A24C', plinth: '#1E2026', lace: '#E6C884', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_pro;
    const glowHex = resolveHex(accentColor, pal.glow);
    const ozLabel = glovePadding <= 0.92 ? '10 OZ' : (glovePadding >= 1.12 ? '16 OZ' : '12 OZ');

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const L = strictLayout({
        S,
        pad: glovePadding,
        plinthW: 0.92 * S,
        plinthH: 0.14 * S,
        plinthD: 0.56 * S,
        deckH: 0.024 * S,
        cuffH: 0.21 * S,
        cuffRx: 0.115 * S,
        cuffRz: 0.095 * S,
        fistH: 0.36 * S,
        fistRx: 0.165 * S * glovePadding,
        fistRz: 0.145 * S * glovePadding,
        pairHalfX: 0.245 * S,
        standTopY: (hasPedestal ? 0.27 : 0.02) * S,
        labelY: (hasPedestal ? 0.96 : 0.72) * S
    });

    const matLeather = makeMat('mat_glove_leather', 'primary_surface', {
        color: pal.leather, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.28, microKind: 'leather'
    });
    const matPalm = makeMat('mat_glove_palm', 'cloth_accent', {
        color: pal.palm, roughness: 0.54, metalness: 0.02, microKind: 'leather'
    });
    const matPiping = makeMat('mat_glove_piping', 'secondary_trim', {
        color: pal.piping, roughness: 0.66, metalness: 0.04, microKind: 'leather'
    });
    const matRubber = makeMat('mat_plinth_rubber', 'secondary_trim', {
        color: pal.plinth, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
    });
    const matMetal = makeMat('mat_glove_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matLace = makeMat('mat_glove_lace', 'cloth_accent', {
        color: pal.lace, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matGlow = makeMat('mat_showcase_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_pro;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_glove_leather) matByName.mat_glove_leather.color.set(p.leather);
        if (matByName.mat_glove_palm) matByName.mat_glove_palm.color.set(p.palm);
        if (matByName.mat_glove_piping) matByName.mat_glove_piping.color.set(p.piping);
        if (matByName.mat_glove_hardware) matByName.mat_glove_hardware.color.set(p.metal);
        if (matByName.mat_glove_lace) matByName.mat_glove_lace.color.set(p.lace);
        if (matByName.mat_showcase_glow) {
            matByName.mat_showcase_glow.color.set(g);
            setDayEmissive(matByName.mat_showcase_glow, g, 0.25);
            setNightEmissive(matByName.mat_showcase_glow, g, 1.45);
        }
    });

    const matCrestDecal = makeCanvasDecal('mat_glove_crest_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.fillStyle = '#181C24';
        ctx2d.beginPath();
        ctx2d.roundRect(24, 24, w - 48, h - 48, 36);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.stroke();
        ctx2d.fillStyle = pal.metal;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, 62);
        ctx2d.lineTo(w * 0.57, 108);
        ctx2d.lineTo(w * 0.66, 108);
        ctx2d.lineTo(w * 0.59, 136);
        ctx2d.lineTo(w * 0.62, 180);
        ctx2d.lineTo(w * 0.5, 152);
        ctx2d.lineTo(w * 0.38, 180);
        ctx2d.lineTo(w * 0.41, 136);
        ctx2d.lineTo(w * 0.34, 108);
        ctx2d.lineTo(w * 0.43, 108);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.font = 'bold 58px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('CHAMPION', w * 0.5, 255, w - 96);
        ctx2d.fillStyle = pal.metal;
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.fillText(ozLabel, w * 0.5, 320, w - 120);
    }, { width: 512, height: 384, roughness: 0.44, metalness: 0.12 });

    const matCuffPatch = makeCanvasDecal('mat_cuff_patch_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#F4EFE6';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.leather;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(12, 12, w - 24, h - 24);
        ctx2d.fillStyle = '#1C2028';
        ctx2d.font = 'bold 54px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(`PRO ${ozLabel}`, w * 0.5, h * 0.64, w - 48);
    }, { width: 384, height: 144, roughness: 0.70, metalness: 0.02 });

    const buildSingleGlove = (side, parentHost) => {
        const tag = side;
        const sgn = side === 'l' ? 1 : -1;
        const gloveGrp = makeGroup(`boxing_glove_${tag}_grp`);
        parentHost.add(gloveGrp);

        // 1. Extended leather wrist cuff (lofted oval cylinder)
        const cuffPath = [
            [0, 0, 0],
            [0, L.cuffH * 0.48, 0.004 * S],
            [0, L.cuffH * 1.02, 0.010 * S]
        ];
        const cuffStations = [
            { t: 0.0, profile: 'circle', scaleX: L.cuffRx * 1.06, scaleY: L.cuffRz * 1.06 },
            { t: 0.5, profile: 'circle', scaleX: L.cuffRx * 0.96, scaleY: L.cuffRz * 0.94 },
            { t: 1.0, profile: 'circle', scaleX: L.cuffRx * 1.12, scaleY: L.cuffRz * 1.10 }
        ];
        const cuffMesh = markNamedPart(makeMesh(
            `glove_${tag}_cuff`,
            makeLoftSurface(cuffPath, cuffStations, { tubularSeg: lodSeg(8, 6), radialSeg: lodSeg(14, 10), normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }),
            matLeather
        ));
        gloveGrp.add(cuffMesh);

        // Recessed dark inner cuff opening + bottom piping collar
        const innerCuffCap = makeMesh(
            `glove_${tag}_cuff_inner_liner`,
            makeLatheProfile([[0, 0.014 * S], [L.cuffRx * 0.86, 0.014 * S], [L.cuffRx * 0.88, 0.0], [0, 0.0]], lodSeg(14, 10), [1, 1, L.cuffRz / L.cuffRx]),
            matRubber
        );
        innerCuffCap.position.set(0, 0.004 * S, 0);
        const rimPipingGeo = new THREE.TorusGeometry(L.cuffRx * 1.04, 0.011 * S, 8, lodSeg(20, 14));
        const rimPiping = makeMesh(`glove_${tag}_cuff_piping`, rimPipingGeo, matPiping);
        rimPiping.rotation.x = Math.PI * 0.5;
        rimPiping.scale.set(1.0, L.cuffRz / L.cuffRx, 1.0);
        rimPiping.position.set(0, 0.008 * S, 0);
        rimPipingGeo.dispose();
        gloveGrp.add(innerCuffCap, rimPiping);

        // 2. Main padded fist & knuckle dome (curved loft)
        const fistPath = [
            [0, L.cuffH * 0.86, 0.008 * S],
            [0, L.cuffH + L.fistH * 0.30, 0.022 * S],
            [0, L.cuffH + L.fistH * 0.68, 0.036 * S],
            [0, L.cuffH + L.fistH * 0.96, 0.008 * S],
            [0, L.cuffH + L.fistH * 0.98, -0.056 * S]
        ];
        const fistStations = [
            { t: 0.00, profile: 'circle', scaleX: L.cuffRx * 1.12, scaleY: L.cuffRz * 1.08 },
            { t: 0.28, profile: 'circle', scaleX: L.fistRx * 0.96, scaleY: L.fistRz * 0.92 },
            { t: 0.62, profile: 'circle', scaleX: L.fistRx * 1.08, scaleY: L.fistRz * 1.04 },
            { t: 0.86, profile: 'circle', scaleX: L.fistRx * 0.92, scaleY: L.fistRz * 0.88 },
            { t: 1.00, profile: 'circle', scaleX: L.fistRx * 0.58, scaleY: L.fistRz * 0.54 }
        ];
        const fistMesh = markNamedPart(makeMesh(
            `glove_${tag}_fist_body`,
            makeLoftSurface(fistPath, fistStations, { tubularSeg: lodSeg(14, 10), radialSeg: lodSeg(16, 12), normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }),
            matLeather
        ));
        gloveGrp.add(fistMesh);

        // Curled fingertip hood overhang on inner palm top (-Z)
        const fingerHood = makeMesh(
            `glove_${tag}_finger_hood`,
            makeSmoothBlob(L.fistRx * 0.74, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 8), amp: 0.03, scaleX: 1.08, scaleY: 0.72, scaleZ: 0.78, seed: sgn > 0 ? 17 : 31 }),
            matLeather
        );
        fingerHood.position.set(0, L.cuffH + L.fistH * 0.86, -L.fistRz * 0.44);
        gloveGrp.add(fingerHood);

        // 3. Contrasting inner palm panel + grip bar + breathable vent holes (-Z palm side)
        const palmPad = markNamedPart(makeMesh(
            `glove_${tag}_palm_panel`,
            makeRecessedPanel(L.fistRx * 1.18, L.fistH * 0.54, 0.038 * S, 0.022 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' }),
            matPalm
        ));
        palmPad.position.set(0, L.cuffH + L.fistH * 0.34, -L.fistRz * 0.72);
        const gripBar = makeMesh(
            `glove_${tag}_grip_bar`,
            makeRoundedBox(L.fistRx * 1.10, 0.044 * S, 0.046 * S, 0.016 * S, 2, 2.4),
            matPalm
        );
        gripBar.position.set(0, L.cuffH + L.fistH * 0.62, -L.fistRz * 0.76);
        gloveGrp.add(palmPad, gripBar);

        const ventGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.014 * S, 8);
        for (const vx of [-0.036 * S, 0, 0.036 * S]) {
            const vent = makeMesh(`glove_${tag}_palm_vent_${vx > 0 ? 'l' : (vx < 0 ? 'r' : 'c')}`, ventGeo, matPiping);
            vent.rotation.x = Math.PI * 0.5;
            vent.position.set(vx, L.cuffH + L.fistH * 0.34, -L.fistRz * 0.88);
            gloveGrp.add(vent);
        }
        ventGeo.dispose();

        // 4. Sculpted attached padded thumb (tucked along inner -sgn side) + leather thumb-lock bridge
        const thumbPts = [
            [-sgn * (L.cuffRx * 0.78), L.cuffH * 0.96, -0.018 * S],
            [-sgn * (L.fistRx * 1.02), L.cuffH + L.fistH * 0.24, -0.068 * S],
            [-sgn * (L.fistRx * 0.94), L.cuffH + L.fistH * 0.56, -0.088 * S],
            [-sgn * (L.fistRx * 0.52), L.cuffH + L.fistH * 0.72, -0.098 * S]
        ];
        const rThumbBase = 0.056 * S * L.pad;
        const rThumbTip = 0.046 * S * L.pad;
        const thumbMesh = markNamedPart(makeMesh(
            `glove_${tag}_thumb`,
            makeTaperedTube(thumbPts, [rThumbBase * 0.92, rThumbBase, rThumbBase * 0.96, rThumbTip], lodSeg(12, 8), lodSeg(12, 8), { capEnds: true }),
            matLeather
        ));
        const thumbLock = makeMesh(
            `glove_${tag}_thumb_lock_bridge`,
            makeRoundedBox(0.052 * S, 0.058 * S, 0.024 * S, 0.008 * S, 2, 2.3),
            matPiping
        );
        thumbLock.position.set(-sgn * (L.fistRx * 0.58), L.cuffH + L.fistH * 0.68, -0.082 * S);
        gloveGrp.add(thumbMesh, thumbLock);

        // 5. Twin padded forearm wrist bolsters on palm side (-Z)
        for (const bx of [-1, 1]) {
            const bolster = makeMesh(
                `glove_${tag}_wrist_bolster_${bx > 0 ? 'l' : 'r'}`,
                makeRoundedBox(0.044 * S, L.cuffH * 0.86, 0.048 * S, 0.016 * S, 2, 2.4),
                matLeather
            );
            bolster.position.set(bx * (L.cuffRx * 0.56), L.cuffH * 0.48, -L.cuffRz * 0.84);
            gloveGrp.add(bolster);
        }

        // 6. Piping seam rib separating dorsal knuckle leather from inner palm
        const seamPts = [
            [sgn * (L.fistRx * 0.92), L.cuffH * 0.96, -0.010 * S],
            [sgn * (L.fistRx * 1.02), L.cuffH + L.fistH * 0.42, -0.018 * S],
            [sgn * (L.fistRx * 0.82), L.cuffH + L.fistH * 0.84, -0.036 * S]
        ];
        const sideSeam = makeMesh(
            `glove_${tag}_seam_piping`,
            makeTaperedTube(seamPts, 0.0085 * S, lodSeg(10, 6), 8, { capEnds: true }),
            matPiping
        );
        gloveGrp.add(sideSeam);

        // 7. Closure mechanism (structure knob: velcro_strap vs lace_up)
        if (closureStyle === 'velcro_strap') {
            const strapPts = [];
            const strapSteps = 16;
            const rStrapX = L.cuffRx * 1.09;
            const rStrapZ = L.cuffRz * 1.09;
            for (let i = 0; i <= strapSteps; i++) {
                const ang = -Math.PI * 0.35 + (i / strapSteps) * (Math.PI * 1.72);
                strapPts.push([Math.sin(ang) * rStrapX, L.cuffH * 0.46, Math.cos(ang) * rStrapZ]);
            }
            const velcroStrap = markNamedPart(makeMesh(
                `glove_${tag}_velcro_strap`,
                makeTaperedTube(strapPts, 0.015 * S, lodSeg(16, 12), 8, { profile: 'strap', aspect: 2.9, widthHint: [0, 1, 0], capEnds: true }),
                matPalm
            ));
            const pullTab = makeMesh(
                `glove_${tag}_velcro_pull_tab`,
                makeRoundedBox(0.036 * S, 0.072 * S, 0.018 * S, 0.007 * S, 2, 2.4),
                matRubber
            );
            pullTab.position.set(sgn * (L.cuffRx * 0.98), L.cuffH * 0.46, -L.cuffRz * 0.56);
            pullTab.rotation.y = sgn * 0.65;

            const patchPlate = makeMesh(
                `glove_${tag}_cuff_patch`,
                makeRoundedBox(0.118 * S, 0.050 * S, 0.016 * S, 0.006 * S, 2, 2.4),
                matPiping
            );
            patchPlate.position.set(0, L.cuffH * 0.46, L.cuffRz * 1.12);
            gloveGrp.add(velcroStrap, pullTab, patchPlate);
            mountSurfaceDecal(`glove_${tag}_cuff_patch_face`, patchPlate, matCuffPatch, [0.106 * S, 0.040 * S], {
                face: '+z', surfaceOffset: 0.0045 * S, parent: gloveGrp
            });
        } else {
            const laceChannel = markNamedPart(makeMesh(
                `glove_${tag}_lace_channel`,
                makeRecessedPanel(0.068 * S, L.cuffH * 0.80, 0.026 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
                matRubber
            ));
            laceChannel.position.set(0, L.cuffH * 0.48, -L.cuffRz * 0.98);
            gloveGrp.add(laceChannel);

            const eyeletGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.012 * S, 8);
            const laceRows = [0.22, 0.39, 0.56, 0.73];
            for (let i = 0; i < laceRows.length; i++) {
                const ly = L.cuffH * laceRows[i];
                const lz = -L.cuffRz * 1.07;
                for (const ex of [-0.022 * S, 0.022 * S]) {
                    const eyelet = makeMesh(`glove_${tag}_eyelet_${i}_${ex > 0 ? 'l' : 'r'}`, eyeletGeo, matMetal);
                    eyelet.rotation.x = Math.PI * 0.5;
                    eyelet.position.set(ex, ly, lz);
                    gloveGrp.add(eyelet);
                }
                if (i < laceRows.length - 1) {
                    const lyNext = L.cuffH * laceRows[i + 1];
                    makeStrutBetween(`glove_${tag}_lace_x1_${i}`, [-0.022 * S, ly, lz - 0.005 * S], [0.022 * S, lyNext, lz - 0.005 * S], 0.0055 * S, matLace, { embed: 0.006 * S, parent: gloveGrp });
                    makeStrutBetween(`glove_${tag}_lace_x2_${i}`, [0.022 * S, ly, lz - 0.009 * S], [-0.022 * S, lyNext, lz - 0.009 * S], 0.0055 * S, matLace, { embed: 0.006 * S, parent: gloveGrp });
                }
            }
            eyeletGeo.dispose();

            for (const tx of [-1, 1]) {
                const tailPts = [
                    [tx * 0.016 * S, L.cuffH * 0.22, -L.cuffRz * 1.08],
                    [tx * 0.036 * S, L.cuffH * 0.10, -L.cuffRz * 1.15],
                    [tx * 0.044 * S, 0.018 * S, -L.cuffRz * 1.04]
                ];
                const tail = makeMesh(`glove_${tag}_lace_tail_${tx > 0 ? 'l' : 'r'}`, makeTaperedTube(tailPts, 0.005 * S, 8, 6, { capEnds: true }), matLace);
                const aglet = makeMesh(`glove_${tag}_lace_aglet_${tx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.012 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.2), matMetal);
                aglet.position.set(tx * 0.044 * S, 0.018 * S, -L.cuffRz * 1.04);
                gloveGrp.add(tail, aglet);
            }
        }

        // 8. High-res championship crest decal on dorsal knuckle face (+Z)
        const crestPlate = makeMesh(
            `glove_${tag}_crest_badge`,
            makeRoundedBox(L.fistRx * 0.92, L.fistH * 0.36, 0.016 * S, 0.008 * S, 2, 2.4),
            matPiping
        );
        crestPlate.position.set(0, L.cuffH + L.fistH * 0.44, L.fistRz * 1.00);
        crestPlate.rotation.x = -0.08;
        gloveGrp.add(crestPlate);
        mountSurfaceDecal(`glove_${tag}_crest_decal`, crestPlate, matCrestDecal, [L.fistRx * 0.84, L.fistH * 0.31], {
            face: '+z', surfaceOffset: 0.0045 * S, parent: gloveGrp
        });

        return gloveGrp;
    };

    // Optional studio display pedestal, angled glove cradles, plaque bezel & spinning emblem
    if (hasPedestal) {
        const plinth = markNamedPart(makeMesh('glove_showcase_plinth', makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness), matRubber));
        plinth.position.set(0, L.plinthH * 0.5 + 0.016 * S, 0);
        const plinthDeck = markNamedPart(makeMesh('glove_plinth_deck', makeRoundedBox(L.plinthW * 0.92, L.deckH, L.plinthD * 0.88, 0.010 * S, 2, 2.5), matMetal));
        plinthDeck.position.set(0, L.plinthH + 0.016 * S + L.deckH * 0.5 - 0.004 * S, 0);
        const ledTrim = makeMesh('glove_plinth_led_strip', makeRoundedBox(L.plinthW * 0.84, 0.010 * S, L.plinthD * 0.82, 0.004 * S, 1, 2.2), matGlow, false);
        ledTrim.position.set(0, L.plinthH + 0.016 * S + L.deckH + 0.002 * S, 0);
        animGroup.add(plinth, plinthDeck, ledTrim);

        const footGeo = makeRoundedBox(0.11 * S, 0.028 * S, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`glove_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
                foot.position.set(sx * (L.plinthW * 0.41), 0.014 * S, sz * (L.plinthD * 0.38));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const plaqueHousing = markNamedPart(makeMesh('glove_plaque_bezel', makeRoundedBox(0.36 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6), matMetal));
        mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
        const matPlaque = makeCanvasDecal('mat_glove_plaque_decal', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#141821';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = glowHex;
            ctx2d.lineWidth = 8;
            ctx2d.strokeRect(10, 10, w - 20, h - 20);
            ctx2d.fillStyle = '#FFFFFF';
            ctx2d.font = 'bold 42px sans-serif';
            ctx2d.textAlign = 'center';
            ctx2d.fillText(`PRO BOXING · ${ozLabel}`, w * 0.5, h * 0.50, w - 56);
            ctx2d.fillStyle = glowHex;
            ctx2d.font = 'bold 26px sans-serif';
            ctx2d.fillText(closureStyle === 'lace_up' ? 'LACE-UP CHAMPIONSHIP SERIES' : 'VELCRO SPARRING SERIES', w * 0.5, h * 0.80, w - 56);
        }, { width: 512, height: 144, dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true });
        mountSurfaceDecal('glove_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], { face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup });

        // Twin angled metal cradle posts embedding securely into plinth and glove cuffs
        for (const [side, sx, zOff] of [['l', 1, 0.02 * S], ['r', -1, -0.02 * S]]) {
            const baseCollar = makeMesh(`glove_stand_collar_${side}`, makeRoundedBox(0.11 * S, 0.026 * S, 0.11 * S, 0.010 * S, 2, 2.4), matMetal);
            baseCollar.position.set(sx * L.pairHalfX, L.plinthH + 0.016 * S + L.deckH + 0.008 * S, zOff);
            animGroup.add(baseCollar);
            makeStrutBetween(
                `glove_stand_rod_${side}`,
                [sx * L.pairHalfX, L.plinthH + 0.02 * S, zOff],
                [sx * L.pairHalfX, L.standTopY + 0.04 * S, zOff],
                [0.022 * S, 0.018 * S],
                matMetal,
                { embed: 0.025 * S, parent: animGroup }
            );
        }

        // Center rear medallion post + spinning championship emblem (core_pivot)
        const centerStem = makeStrutBetween(
            'glove_center_emblem_stem',
            [0, L.plinthH + 0.02 * S, -0.14 * S],
            [0, L.standTopY + 0.28 * S, -0.14 * S],
            [0.016 * S, 0.012 * S],
            matMetal,
            { embed: 0.02 * S, parent: animGroup }
        );
        const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.standTopY + 0.34 * S, -0.14 * S], {
            role: 'energy_core', order: 'XYZ', axes: ['y'], idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
        }));
        const medalRingGeo = new THREE.TorusGeometry(0.068 * S, 0.012 * S, 8, 20);
        const medalRing = makeMesh('glove_emblem_ring', medalRingGeo, matMetal);
        const medalCore = makeMesh('glove_emblem_gem', bakeConvexEdgeHighlight(new THREE.OctahedronGeometry(0.036 * S, 0)), matGlow, false);
        corePivot.add(medalRing, medalCore);
        medalRingGeo.dispose();
        if (centerStem) centerStem.castShadow = true;
    }

    // Mount Left & Right gloves with hero asymmetric display angle (left faces front-3/4, right slightly rotated to showcase thumb & closure)
    const leftHost = makeOffsetGroup(animGroup, 'glove_l_offset', {
        rot: hasPedestal ? [-0.08, -0.26, -0.06] : [0.04, -0.34, -0.08],
        pos: [L.pairHalfX, L.standTopY, hasPedestal ? 0.02 * S : 0.03 * S]
    });
    const rightHost = makeOffsetGroup(animGroup, 'glove_r_offset', {
        rot: hasPedestal ? [0.06, 0.42, 0.08] : [0.08, 0.52, 0.10],
        pos: [-L.pairHalfX, L.standTopY, hasPedestal ? -0.02 * S : -0.03 * S]
    });
    buildSingleGlove('l', leftHost);
    buildSingleGlove('r', rightHost);

    addSocket('label_anchor', animGroup, [0, L.labelY, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_boxing_gloves_main', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}